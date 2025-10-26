// Network Visualization Variables
let nodes = [];
let connections = [];
let networkSketch;
let demoRunning = false;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTypewriter();
    initializeScrollAnimations();
    initializeSkillsRadar();
    initializeNetworkVisualization();
    initializeContactForm();
    initializeMobileMenu();
    initializeSkillCategories();
});

// Typewriter Effect
function initializeTypewriter() {
    const texts = [
        "Senior Software Engineer",
        "Network Monitoring Specialist", 
        "High-Performance Computing Expert",
        "Go • Python • C Developer"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter');
    
    function typeWriter() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeWriter, typeSpeed);
    }
    
    typeWriter();
}

// Scroll Animations
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Skills Radar Chart
function initializeSkillsRadar() {
    const radarContainer = document.getElementById('skills-radar');
    const chart = echarts.init(radarContainer);
    
    const skillsData = {
        languages: [
            { name: 'Go', value: 95 },
            { name: 'Python', value: 90 },
            { name: 'C', value: 85 },
            { name: 'C++', value: 80 }
        ],
        frameworks: [
            { name: 'Gin/Fiber', value: 95 },
            { name: 'Django-REST', value: 85 },
            { name: 'DPDK', value: 90 },
            { name: 'Apache Kafka', value: 88 }
        ],
        databases: [
            { name: 'PostgreSQL', value: 90 },
            { name: 'ClickHouse', value: 85 },
            { name: 'Redis', value: 88 },
            { name: 'MySQL', value: 82 }
        ],
        tools: [
            { name: 'Docker', value: 92 },
            { name: 'AWS', value: 85 },
            { name: 'Git', value: 95 },
            { name: 'CI/CD', value: 88 }
        ]
    };
    
    const option = {
        title: {
            text: 'Technical Skills Proficiency',
            left: 'center',
            textStyle: {
                fontSize: 18,
                fontWeight: 'bold',
                color: '#1e293b'
            }
        },
        radar: {
            indicator: [
                { name: 'Languages', max: 100 },
                { name: 'Frameworks', max: 100 },
                { name: 'Databases', max: 100 },
                { name: 'Tools & DevOps', max: 100 }
            ],
            shape: 'polygon',
            splitNumber: 5,
            axisName: {
                color: '#64748b',
                fontSize: 14,
                fontWeight: 'bold'
            },
            splitLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: ['rgba(20, 184, 166, 0.1)', 'rgba(245, 158, 11, 0.1)']
                }
            }
        },
        series: [{
            name: 'Skills',
            type: 'radar',
            data: [{
                value: [90, 88, 86, 90],
                name: 'Current Level',
                areaStyle: {
                    color: 'rgba(245, 158, 11, 0.3)'
                },
                lineStyle: {
                    color: '#f59e0b',
                    width: 3
                },
                itemStyle: {
                    color: '#f59e0b'
                }
            }]
        }],
        animation: true,
        animationDuration: 2000,
        animationEasing: 'cubicOut'
    };
    
    chart.setOption(option);
    
    // Responsive chart
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Skill Categories Interaction
function initializeSkillCategories() {
    const skillCategories = document.querySelectorAll('.skill-category');
    
    skillCategories.forEach(category => {
        category.addEventListener('click', function() {
            const categoryType = this.dataset.category;
            showSkillDetails(categoryType);
        });
    });
}

function showSkillDetails(category) {
    const details = {
        languages: {
            title: 'Programming Languages',
            content: 'Expert in Go, Python, and C with 4+ years of experience in building high-performance network applications and system-level programming.'
        },
        frameworks: {
            title: 'Frameworks & APIs',
            content: 'Specialized in Golang frameworks (Gin, Fiber), network processing libraries (DPDK), and messaging systems (Apache Kafka, ZeroMQ).'
        },
        databases: {
            title: 'Databases',
            content: 'Experience with relational databases (PostgreSQL, MySQL), time-series databases (ClickHouse), and caching solutions (Redis).'
        },
        tools: {
            title: 'DevOps & Tools',
            content: 'Proficient in containerization (Docker), cloud platforms (AWS), version control (Git), and CI/CD pipelines.'
        }
    };
    
    const detail = details[category];
    if (detail) {
        alert(`${detail.title}\n\n${detail.content}`);
    }
}

// Network Visualization
function initializeNetworkVisualization() {
    const networkContainer = document.getElementById('network-container');
    
    networkSketch = function(p) {
        let particles = [];
        let connections = [];
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('network-container');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(245, 158, 11, 100);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
            
            // Draw connections
            p.stroke(20, 184, 166, 50);
            p.strokeWeight(1);
            
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        const alpha = p.map(dist, 0, 100, 100, 0);
                        p.stroke(20, 184, 166, alpha);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    };
    
    new p5(networkSketch);
    
    // Network Demo
    initializeNetworkDemo();
}

function initializeNetworkDemo() {
    const demoContainer = document.getElementById('network-demo');
    const toggleButton = document.getElementById('demo-toggle');
    let demoSketch;
    
    toggleButton.addEventListener('click', function() {
        if (!demoRunning) {
            startNetworkDemo();
            this.textContent = 'Stop Demo';
            demoRunning = true;
        } else {
            stopNetworkDemo();
            this.textContent = 'Start Demo';
            demoRunning = false;
        }
    });
    
    function startNetworkDemo() {
        demoSketch = function(p) {
            let nodes = [];
            let dataPackets = [];
            let stats = {
                packetsProcessed: 0,
                throughput: 0
            };
            
            p.setup = function() {
                const canvas = p.createCanvas(demoContainer.offsetWidth, 384);
                canvas.parent('network-demo');
                
                // Create network nodes
                for (let i = 0; i < 8; i++) {
                    nodes.push({
                        x: p.random(50, p.width - 50),
                        y: p.random(50, p.height - 50),
                        size: p.random(15, 25),
                        load: p.random(0, 100),
                        connections: []
                    });
                }
                
                // Create connections
                for (let i = 0; i < nodes.length; i++) {
                    for (let j = i + 1; j < nodes.length; j++) {
                        if (p.random() < 0.3) {
                            nodes[i].connections.push(j);
                            nodes[j].connections.push(i);
                        }
                    }
                }
            };
            
            p.draw = function() {
                p.background(30, 41, 59);
                
                // Draw connections
                p.stroke(20, 184, 166, 100);
                p.strokeWeight(2);
                nodes.forEach((node, i) => {
                    node.connections.forEach(connIndex => {
                        const connNode = nodes[connIndex];
                        p.line(node.x, node.y, connNode.x, connNode.y);
                    });
                });
                
                // Draw nodes
                nodes.forEach(node => {
                    // Node load indicator
                    const loadColor = p.lerpColor(
                        p.color(34, 197, 94), // Green
                        p.color(239, 68, 68), // Red
                        node.load / 100
                    );
                    
                    p.fill(loadColor);
                    p.noStroke();
                    p.ellipse(node.x, node.y, node.size);
                    
                    // Node border
                    p.stroke(255, 255, 255, 150);
                    p.strokeWeight(2);
                    p.noFill();
                    p.ellipse(node.x, node.y, node.size + 4);
                    
                    // Update load
                    node.load = p.constrain(node.load + p.random(-5, 5), 0, 100);
                });
                
                // Create data packets
                if (p.frameCount % 30 === 0) {
                    const source = p.floor(p.random(nodes.length));
                    const target = p.floor(p.random(nodes.length));
                    if (source !== target) {
                        dataPackets.push({
                            x: nodes[source].x,
                            y: nodes[source].y,
                            targetX: nodes[target].x,
                            targetY: nodes[target].y,
                            progress: 0,
                            speed: p.random(0.01, 0.03)
                        });
                    }
                }
                
                // Draw and update data packets
                p.fill(245, 158, 11);
                p.noStroke();
                dataPackets = dataPackets.filter(packet => {
                    packet.progress += packet.speed;
                    
                    if (packet.progress >= 1) {
                        stats.packetsProcessed++;
                        return false;
                    }
                    
                    packet.x = p.lerp(packet.x, packet.targetX, packet.progress);
                    packet.y = p.lerp(packet.y, packet.targetY, packet.progress);
                    
                    p.ellipse(packet.x, packet.y, 6);
                    return true;
                });
                
                // Display stats
                p.fill(255);
                p.textSize(14);
                p.textAlign(p.LEFT);
                p.text(`Packets Processed: ${stats.packetsProcessed}`, 10, 20);
                p.text(`Active Connections: ${nodes.reduce((sum, node) => sum + node.connections.length, 0) / 2}`, 10, 40);
                p.text(`Network Load: ${p.floor(p.map(stats.packetsProcessed, 0, 1000, 0, 100))}%`, 10, 60);
            };
        };
        
        new p5(demoSketch);
    }
    
    function stopNetworkDemo() {
        // Clear the demo container
        demoContainer.innerHTML = '';
    }
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('quick-contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Show success message
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            this.reset();
        } else {
            showNotification('Please fill in all fields correctly.', 'error');
        }
    });
    
    function validateForm(data) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return data.name.trim() !== '' && 
               emailRegex.test(data.email) && 
               data.message.trim() !== '';
    }
    
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-6 p-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInCubic',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }
}

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle mobile menu (you can expand this functionality)
            alert('Mobile menu functionality - you can expand this with a dropdown menu');
        });
    }
}

// Add hover effects to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.hover-lift');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });
});

// Smooth page transitions
window.addEventListener('beforeunload', function() {
    anime({
        targets: 'body',
        opacity: 0,
        duration: 300,
        easing: 'easeInCubic'
    });
});