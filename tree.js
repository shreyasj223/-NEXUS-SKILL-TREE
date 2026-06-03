export class SkillTreeRenderer {
  constructor(svgElementId, onSelectNode) {
    this.svg = document.getElementById(svgElementId);
    this.viewport = this.svg.querySelector('.viewport');
    this.connectionsGroup = this.svg.querySelector('.connections-group');
    this.nodesGroup = this.svg.querySelector('.nodes-group');
    this.onSelectNode = onSelectNode;

    this.panX = 0;
    this.panY = 0;
    this.zoom = 1.0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;

    this.skillsData = null;
    this.unlockedSkills = new Set();
    this.selectedNodeId = null;

    this.initEvents();
  }

  setData(skillsData, unlockedSkills, selectedNodeId) {
    this.skillsData = skillsData;
    this.unlockedSkills = unlockedSkills;
    this.selectedNodeId = selectedNodeId;
    this.render();
  }

  setSelectedNode(nodeId) {
    this.selectedNodeId = nodeId;
    this.updateActiveStates();
  }

  initEvents() {
    // Zoom with scroll wheel
    this.svg.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = 1.1;
      const rect = this.svg.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Mouse position in coordinate system before zoom
      const prevX = (mouseX - this.panX) / this.zoom;
      const prevY = (mouseY - this.panY) / this.zoom;

      if (e.deltaY < 0) {
        this.zoom = Math.min(2.0, this.zoom * zoomFactor);
      } else {
        this.zoom = Math.max(0.4, this.zoom / zoomFactor);
      }

      // Adjust pan to zoom towards mouse cursor
      this.panX = mouseX - prevX * this.zoom;
      this.panY = mouseY - prevY * this.zoom;

      this.applyTransform();
    }, { passive: false });

    // Drag to Pan
    this.svg.addEventListener('mousedown', (e) => {
      // Only pan if clicking on the background or SVG grid, not on a node button/circle
      if (e.target.closest('.node-element')) return;
      this.isDragging = true;
      this.svg.style.cursor = 'grabbing';
      this.startX = e.clientX - this.panX;
      this.startY = e.clientY - this.panY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.startX;
      this.panY = e.clientY - this.startY;
      this.applyTransform();
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.svg.style.cursor = 'grab';
      }
    });

    // Touch support for mobile devices
    let touchStartDist = 0;
    this.svg.addEventListener('touchstart', (e) => {
      if (e.target.closest('.node-element')) return;
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.startX = e.touches[0].clientX - this.panX;
        this.startY = e.touches[0].clientY - this.panY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    });

    this.svg.addEventListener('touchmove', (e) => {
      if (this.isDragging && e.touches.length === 1) {
        this.panX = e.touches[0].clientX - this.startX;
        this.panY = e.touches[0].clientY - this.startY;
        this.applyTransform();
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = dist / touchStartDist;
        touchStartDist = dist;
        this.zoom = Math.max(0.4, Math.min(2.0, this.zoom * factor));
        this.applyTransform();
      }
    });

    this.svg.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  applyTransform() {
    this.viewport.setAttribute('transform', `translate(${this.panX}, ${this.panY}) scale(${this.zoom})`);
  }

  centerOnTree() {
    if (!this.skillsData) return;
    const rect = this.svg.getBoundingClientRect();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    
    Object.values(this.skillsData).forEach(node => {
      if (node.x < minX) minX = node.x;
      if (node.x > maxX) maxX = node.x;
      if (node.y < minY) minY = node.y;
      if (node.y > maxY) maxY = node.y;
    });

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    this.zoom = Math.min(
      rect.width / (maxX - minX + 300),
      rect.height / (maxY - minY + 300),
      1.0
    );
    this.panX = rect.width / 2 - midX * this.zoom;
    this.panY = rect.height / 2 - midY * this.zoom;
    this.applyTransform();
  }

  render() {
    if (!this.skillsData) return;

    this.connectionsGroup.innerHTML = '';
    this.nodesGroup.innerHTML = '';

    // Step 1: Draw connection curves (paths)
    Object.values(this.skillsData).forEach(skill => {
      skill.prerequisites.forEach(prereqId => {
        const parent = this.skillsData[prereqId];
        if (!parent) return;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const x1 = parent.x;
        const y1 = parent.y;
        const x2 = skill.x;
        const y2 = skill.y;

        // Elegant cubic Bezier horizontal curve
        const controlOffset = (x2 - x1) / 2;
        const d = `M ${x1} ${y1} C ${x1 + controlOffset} ${y1}, ${x2 - controlOffset} ${y2}, ${x2} ${y2}`;
        
        path.setAttribute('d', d);
        path.setAttribute('class', 'connection-line');
        path.dataset.parent = prereqId;
        path.dataset.child = skill.id;

        this.connectionsGroup.appendChild(path);
      });
    });

    // Step 2: Draw node elements
    Object.values(this.skillsData).forEach(skill => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'node-element');
      g.setAttribute('transform', `translate(${skill.x}, ${skill.y})`);
      g.dataset.id = skill.id;

      // Glow effect background filter (styled in CSS)
      const outerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      outerRing.setAttribute('r', '32');
      outerRing.setAttribute('class', 'node-glow-ring');
      g.appendChild(outerRing);

      // Base Circle
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '28');
      circle.setAttribute('class', 'node-circle');
      g.appendChild(circle);

      // Inner decorative ring
      const innerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      innerRing.setAttribute('r', '22');
      innerRing.setAttribute('class', 'node-inner-ring');
      g.appendChild(innerRing);

      // Label (Skill Level text badge)
      const badge = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      badge.setAttribute('class', 'node-level-badge');
      badge.setAttribute('transform', 'translate(22, -22)');
      
      const badgeCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      badgeCircle.setAttribute('r', '10');
      
      const badgeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      badgeText.setAttribute('text-anchor', 'middle');
      badgeText.setAttribute('dy', '3.5');
      badgeText.setAttribute('class', 'badge-text');

      badge.appendChild(badgeCircle);
      badge.appendChild(badgeText);
      g.appendChild(badge);

      // Icon / Initials
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('dy', '6');
      text.setAttribute('class', 'node-icon');
      
      // Extract initials or use icon if fits. Let's make it the first 2 characters of name
      const name = skill.name;
      const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
      text.textContent = initials;
      g.appendChild(text);

      // Title below the node
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('y', '50');
      label.setAttribute('class', 'node-label');
      label.textContent = skill.name;
      g.appendChild(label);

      // Interaction
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelectNode(skill.id);
      });

      this.nodesGroup.appendChild(g);
    });

    this.updateActiveStates();
  }

  updateActiveStates() {
    if (!this.skillsData) return;

    // Update nodes
    const nodeElements = this.nodesGroup.querySelectorAll('.node-element');
    nodeElements.forEach(el => {
      const skillId = el.dataset.id;
      const skill = this.skillsData[skillId];
      if (!skill) return;

      const isUnlocked = this.unlockedSkills.has(skillId);
      const isPrereqsMet = skill.prerequisites.every(pId => this.unlockedSkills.has(pId));
      
      // Levels calculation
      const currentLevel = skill.level || 0;
      const badgeText = el.querySelector('.badge-text');
      const badge = el.querySelector('.node-level-badge');
      
      badgeText.textContent = currentLevel;
      if (currentLevel > 0) {
        badge.classList.add('active');
      } else {
        badge.classList.remove('active');
      }

      el.classList.remove('locked', 'unlockable', 'unlocked', 'selected');

      if (isUnlocked) {
        el.classList.add('unlocked');
      } else if (isPrereqsMet) {
        el.classList.add('unlockable');
      } else {
        el.classList.add('locked');
      }

      if (skillId === this.selectedNodeId) {
        el.classList.add('selected');
      }
    });

    // Update connection lines
    const lineElements = this.connectionsGroup.querySelectorAll('.connection-line');
    lineElements.forEach(line => {
      const parentId = line.dataset.parent;
      const childId = line.dataset.child;

      const isParentUnlocked = this.unlockedSkills.has(parentId);
      const isChildUnlocked = this.unlockedSkills.has(childId);

      line.classList.remove('active', 'part-active', 'locked');

      if (isChildUnlocked) {
        line.classList.add('active'); // Flowing neon glow
      } else if (isParentUnlocked) {
        line.classList.add('part-active'); // Solid lit line
      } else {
        line.classList.add('locked'); // Dim dashed line
      }
    });
  }
}
