const curriculumData = [
    { week: 1, title: "Introduction to Cybersecurity and Setting Up Lab Environment" },
    { week: 2, title: "Understanding and Analyzing Threat Models" },
    { week: 3, title: "Web Application Security Testing Basics" },
    { week: 4, title: "Network Traffic Analysis with Wireshark" },
    { week: 5, title: "Introduction to Vulnerability Scanning" },
    { week: 6, title: "Penetration Testing Basics" },
    { week: 7, title: "System Hardening and Secure Configuration" },
    { week: 8, title: "Monitoring and Threat Detection" },
    { week: 9, title: "Incident Response Planning" },
    { week: 10, title: "Security Documentation and Reporting" },
    { week: 11, title: "Final Vulnerability Assessment and Fixing" },
    { week: 12, title: "Presentation and Deployment of Findings" },
    { week: 13, title: "Internship Completion Video" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Add scroll reveal classes to sections
    document.querySelectorAll('.card, .tools-section, .resources-section').forEach(el => {
        el.classList.add('reveal');
    });

    // Populate Timeline
    const timelineContainer = document.getElementById('timeline-container');
    
    curriculumData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item reveal';
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-week">Week ${item.week}</div>
                <h3 class="timeline-title">${item.title}</h3>
            </div>
        `;
        
        timelineContainer.appendChild(timelineItem);
    });

    // Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve after revealing if you only want it to animate once
                // revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(item => {
        revealObserver.observe(item);
    });

    // Smooth scrolling for nav links
    document.querySelectorAll('nav a, .cta-button').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            if(this.tagName === 'A' && this.closest('nav')) {
                document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
                this.classList.add('active');
            }
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Matrix Background Effect (optimized)
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const matrixBg = document.getElementById('matrix-canvas');
    
    matrixBg.appendChild(canvas);
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Matrix characters - mixing katakana, latin, and numbers
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
    const drops = [];
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    
    for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * -100; // Start at random heights above screen
    }
    
    function drawMatrix() {
        // Semi-transparent black to create fade effect
        ctx.fillStyle = 'rgba(3, 5, 9, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            
            // Randomize color slightly between cyan and green
            if(Math.random() > 0.9) {
                ctx.fillStyle = '#fff'; // Occasional white flash
            } else if (Math.random() > 0.5) {
                ctx.fillStyle = '#00f3ff'; // Cyan
            } else {
                ctx.fillStyle = 'rgba(0, 243, 255, 0.5)'; // Dimmer cyan
            }
            
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i] += 0.5; // Slower falling speed
        }
    }
    
    // Run matrix animation
    let matrixInterval = setInterval(drawMatrix, 35);

    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    // 3D Tilt Effect for Tool Cards
    const toolCards = document.querySelectorAll('.tool-card');
    
    toolCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // Interactive Modules Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });

    // Terminal Logic
    const terminalInput = document.getElementById('terminal-input');
    const terminalBody = document.getElementById('terminal-body');

    terminalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = this.value.trim();
            this.value = '';
            
            if (command) {
                appendTerminalLine(`root@cyberhq:~# ${command}`, false);
                processCommand(command.toLowerCase());
            }
        }
    });

    function appendTerminalLine(text, isError = false) {
        const p = document.createElement('p');
        p.textContent = text;
        if (isError) p.classList.add('error');
        terminalBody.appendChild(p);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function processCommand(cmd) {
        if (cmd.startsWith('ping ')) {
            const target = cmd.split(' ')[1];
            appendTerminalLine(`Resolving ${target}...`);
            fetch('/api/ping', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ target: target })
            })
            .then(res => res.json())
            .then(data => {
                if(data.error) {
                    appendTerminalLine(data.error, true);
                } else {
                    appendTerminalLine(`Reply from ${data.ip}: bytes=32 time=12ms TTL=54`);
                    setTimeout(() => appendTerminalLine(`Reply from ${data.ip}: bytes=32 time=14ms TTL=54`), 500);
                }
            })
            .catch(err => appendTerminalLine(`Network error: ${err.message}`, true));
            return;
        }

        switch(cmd) {
            case 'help':
                appendTerminalLine("Available commands: help, whoami, ping <host>, clear, date");
                break;
            case 'whoami':
                appendTerminalLine("root (Superuser)");
                break;
            case 'ping':
                appendTerminalLine("Usage: ping <target> (e.g., ping google.com)", true);
                break;
            case 'clear':
                terminalBody.innerHTML = '';
                break;
            case 'date':
                appendTerminalLine(new Date().toString());
                break;
            default:
                appendTerminalLine(`bash: ${cmd}: command not found`, true);
        }
    }

    // Scanner Logic
    const scanBtn = document.getElementById('scan-btn');
    const scanUrl = document.getElementById('scan-url');
    const scanProgressContainer = document.querySelector('.scan-progress-container');
    const scanProgressBar = document.querySelector('.scan-progress-bar');
    const scanStatus = document.getElementById('scan-status');
    const scanResults = document.getElementById('scan-results');

    scanBtn.addEventListener('click', () => {
        const target = scanUrl.value.trim();
        if(!target) {
            alert('Please enter a target URL');
            return;
        }

        scanResults.innerHTML = '';
        scanProgressContainer.style.display = 'block';
        scanBtn.disabled = true;
        scanProgressBar.style.width = '20%';
        scanStatus.textContent = `Connecting to ${target}...`;

        fetch('/api/scan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: target })
        })
        .then(res => res.json())
        .then(data => {
            scanProgressBar.style.width = '100%';
            scanStatus.textContent = "Analysis complete.";
            setTimeout(() => {
                scanProgressContainer.style.display = 'none';
                scanBtn.disabled = false;
                if(data.error) {
                    showScanResults([{level: 'high', text: data.error}]);
                } else {
                    showScanResults(data.results);
                }
            }, 500);
        })
        .catch(err => {
            scanProgressBar.style.width = '100%';
            scanProgressContainer.style.display = 'none';
            scanBtn.disabled = false;
            showScanResults([{level: 'high', text: `Failed to connect: ${err.message}`}]);
        });
    });

    function showScanResults(results) {
        results.forEach((res, i) => {
            setTimeout(() => {
                const div = document.createElement('div');
                div.className = `scan-result-item ${res.level}`;
                let icon = 'fa-triangle-exclamation';
                if(res.level === 'success') icon = 'fa-check-circle';
                
                div.innerHTML = `<i class="fa-solid ${icon}"></i> ${res.text}`;
                scanResults.appendChild(div);
            }, i * 200);
        });
    }

    // Port Scanner Logic
    const portBtn = document.getElementById('port-btn');
    const portTarget = document.getElementById('port-target');
    const portResults = document.getElementById('port-results');

    portBtn.addEventListener('click', () => {
        const target = portTarget.value.trim();
        if(!target) return alert('Enter an IP or Domain');
        
        portBtn.disabled = true;
        portBtn.textContent = "SCANNING...";
        portResults.innerHTML = '';

        fetch('/api/portscan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ target })
        })
        .then(res => res.json())
        .then(data => {
            portBtn.disabled = false;
            portBtn.textContent = "SCAN";
            
            if(data.error) {
                portResults.innerHTML = `<div class="scan-result-item high">${data.error}</div>`;
                return;
            }

            const header = document.createElement('div');
            header.innerHTML = `<strong>Scan Results for ${data.ip}</strong><br><br>`;
            portResults.appendChild(header);

            data.results.forEach((res, i) => {
                setTimeout(() => {
                    const div = document.createElement('div');
                    div.className = `scan-result-item ${res.status}`;
                    let icon = res.status === 'open' ? 'fa-door-open' : 'fa-door-closed';
                    div.innerHTML = `<i class="fa-solid ${icon}"></i> Port ${res.port}: ${res.status.toUpperCase()}`;
                    portResults.appendChild(div);
                }, i * 150);
            });
        })
        .catch(err => {
            portBtn.disabled = false;
            portBtn.textContent = "SCAN";
            portResults.innerHTML = `<div class="scan-result-item high">Error: ${err.message}</div>`;
        });
    });

    // Dir-Buster Logic
    const dirbBtn = document.getElementById('dirb-btn');
    const dirbUrl = document.getElementById('dirb-url');
    const dirbResults = document.getElementById('dirb-results');

    dirbBtn.addEventListener('click', () => {
        const url = dirbUrl.value.trim();
        if(!url) return alert('Enter a URL');
        
        dirbBtn.disabled = true;
        dirbBtn.textContent = "FUZZING...";
        dirbResults.innerHTML = '';

        fetch('/api/dirb', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url })
        })
        .then(res => res.json())
        .then(data => {
            dirbBtn.disabled = false;
            dirbBtn.textContent = "FUZZ";
            
            if(data.error) {
                dirbResults.innerHTML = `<div class="scan-result-item high">${data.error}</div>`;
                return;
            }

            data.results.forEach((res, i) => {
                setTimeout(() => {
                    const div = document.createElement('div');
                    let statusClass = 'status-404';
                    if(res.status === 200) statusClass = 'status-200';
                    else if(res.status === 403) statusClass = 'status-403';
                    
                    div.className = `scan-result-item ${statusClass}`;
                    div.innerHTML = `<i class="fa-solid fa-file"></i> ${res.path} - [${res.status}]`;
                    dirbResults.appendChild(div);
                }, i * 150);
            });
        })
        .catch(err => {
            dirbBtn.disabled = false;
            dirbBtn.textContent = "FUZZ";
            dirbResults.innerHTML = `<div class="scan-result-item high">Error: ${err.message}</div>`;
        });
    });

    // Login Portal Logic
    const loginForm = document.getElementById('vulnerable-login-form');
    const loginMessage = document.getElementById('login-message');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const user = document.getElementById('login-user').value;
        
        loginMessage.className = 'login-message'; // Reset

        // Basic SQLi simulation check
        if(user.includes("' OR '1'='1") || user.includes('" OR "1"="1')) {
            loginMessage.textContent = "ACCESS GRANTED: Authentication Bypass Successful via SQL Injection!";
            loginMessage.classList.add('success');
        } else {
            loginMessage.textContent = "ACCESS DENIED: Invalid Credentials.";
            loginMessage.classList.add('error');
        }
    });
});
