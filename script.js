// Website data - Add your websites here
const websites = [
    {
        name: "Lumo",
        description: "A creative web application to explore learning for kids following the french classes curriculum.",
        url: "https://snoopyjackson.github.io/lumo/",
        icon: "🌟",
        color: "cyan"
    },
    {
        name: "Ratatouille",
        description: "Personal Cooking Recipes Web Application.",
        url: "https://snoopyjackson.github.io/ratatouille/",
        icon: "🍲",
        color: "green"
    },
    {
        name: "Time-Turner",
        description: "A web app to learn about History through interactive timelines.",
        url: "https://snoopyjackson.github.io/timeturner/",
        icon: "⏳",
        color: "purple"
    },
    {
        name: "BJJ Foundation",
        description: "A platform to learn Brazilian Jiu-Jitsu techniques and concepts.",
        url: "https://snoopyjackson.github.io/bjjfoundation/",
        icon: "🛡️",
        color: "orange"
    },
    {
        name: "Upside Down",
        description: "Metal Music Research Web Application.",
        url: "https://snoopyjackson.github.io/upside-down/",
        icon: "🎵",
        color: "pink"
    },
    {
        name: "Mantra",
        description: "Glossary of Yoga, Tai Chi, and Meditation terms.",
        url: "https://snoopyjackson.github.io/mantra/",
        icon: "🧘‍♂️",
        color: "cyan"
    },
    {
        name: "Titan",
        description: "A fitness app to describe exercices by muscles.",
        url: "https://snoopyjackson.github.io/titan/",
        icon: "💪",
        color: "yellow"
    },
    {
        name: "GripLab",
        description: "Glossary of BJJ Techniques & Athletes.",
        url: "https://snoopyjackson.github.io/griplab/",
        icon: "🦾",
        color: "purple"
    }
];

// DOM Elements
const nodesContainer = document.getElementById('nodes-container');
const meshCanvas = document.getElementById('meshCanvas');
const ctx = meshCanvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const tooltipTitle = tooltip.querySelector('.tooltip-title');
const tooltipDescription = tooltip.querySelector('.tooltip-description');
const starfield = document.getElementById('starfield');

// Node positions for mesh drawing
let nodeElements = [];
let animationFrame;

// Initialize
function init() {
    createStarfield();
    createNodes();
    setupCanvas();
    animate();
    window.addEventListener('resize', handleResize);
}

// Create starfield background
function createStarfield() {
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 2 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const opacity = Math.random() * 0.5 + 0.3;
        const duration = Math.random() * 3 + 2;
        
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            --opacity: ${opacity};
            --duration: ${duration}s;
        `;
        
        starfield.appendChild(star);
    }
}

// Create website nodes in a circle
function createNodes() {
    const containerRect = nodesContainer.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    const radius = Math.min(centerX, centerY) * 0.75;
    
    websites.forEach((site, index) => {
        const angle = (index / websites.length) * Math.PI * 2 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        const node = document.createElement('div');
        node.className = 'node';
        node.dataset.color = site.color;
        node.dataset.index = index;
        node.innerHTML = `<span class="node-icon">${site.icon}</span>`;
        
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        
        // Event listeners
        node.addEventListener('mouseenter', (e) => showTooltip(e, site));
        node.addEventListener('mousemove', (e) => moveTooltip(e));
        node.addEventListener('mouseleave', hideTooltip);
        node.addEventListener('click', () => window.open(site.url, '_blank'));
        
        nodesContainer.appendChild(node);
        nodeElements.push(node);
    });
}

// Setup canvas for mesh lines
function setupCanvas() {
    const container = nodesContainer.parentElement;
    meshCanvas.width = container.offsetWidth;
    meshCanvas.height = container.offsetHeight;
}

// Handle window resize
function handleResize() {
    setupCanvas();
    
    // Recalculate node positions
    const containerRect = nodesContainer.getBoundingClientRect();
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;
    const radius = Math.min(centerX, centerY) * 0.75;
    
    nodeElements.forEach((node, index) => {
        const angle = (index / websites.length) * Math.PI * 2 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
    });
}

// Get node center position
function getNodeCenter(node) {
    const rect = node.getBoundingClientRect();
    const containerRect = meshCanvas.getBoundingClientRect();
    
    return {
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2
    };
}

// Draw mesh lines between nodes
function drawMesh(time) {
    ctx.clearRect(0, 0, meshCanvas.width, meshCanvas.height);
    
    const positions = nodeElements.map(node => getNodeCenter(node));
    
    // Draw connecting lines
    for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
            const p1 = positions[i];
            const p2 = positions[j];
            
            const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            const maxDistance = Math.min(meshCanvas.width, meshCanvas.height) * 0.8;
            
            if (distance < maxDistance) {
                const opacity = (1 - distance / maxDistance) * 0.3;
                const pulse = Math.sin(time / 1000 + i + j) * 0.1 + 0.9;
                
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                
                // Create gradient for line
                const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
                gradient.addColorStop(0, `rgba(0, 212, 255, ${opacity * pulse})`);
                gradient.addColorStop(0.5, `rgba(123, 47, 255, ${opacity * pulse})`);
                gradient.addColorStop(1, `rgba(255, 45, 205, ${opacity * pulse})`);
                
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
    
    // Draw lines to center
    const centerX = meshCanvas.width / 2;
    const centerY = meshCanvas.height / 2;
    
    positions.forEach((pos, i) => {
        const pulse = Math.sin(time / 800 + i * 0.5) * 0.15 + 0.85;
        
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        ctx.lineTo(centerX, centerY);
        
        const gradient = ctx.createLinearGradient(pos.x, pos.y, centerX, centerY);
        gradient.addColorStop(0, `rgba(0, 212, 255, ${0.2 * pulse})`);
        gradient.addColorStop(1, `rgba(123, 47, 255, 0)`);
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1;
        ctx.stroke();
    });
}

// Animation loop
function animate(time = 0) {
    drawMesh(time);
    animationFrame = requestAnimationFrame(animate);
}

// Tooltip functions
function showTooltip(e, site) {
    tooltipTitle.textContent = site.name;
    tooltipDescription.textContent = site.description;
    tooltip.classList.add('active');
    moveTooltip(e);
}

function moveTooltip(e) {
    const padding = 20;
    let x = e.clientX + padding;
    let y = e.clientY + padding;
    
    // Keep tooltip within viewport
    const tooltipRect = tooltip.getBoundingClientRect();
    
    if (x + tooltipRect.width > window.innerWidth) {
        x = e.clientX - tooltipRect.width - padding;
    }
    
    if (y + tooltipRect.height > window.innerHeight) {
        y = e.clientY - tooltipRect.height - padding;
    }
    
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
}

function hideTooltip() {
    tooltip.classList.remove('active');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
