// Mobile Menu Toggle and Scroll Effects
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('header');
    
    // Mobile Menu Toggle
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Toggle between hamburger and close icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scroll animations for sections
        animateOnScroll();
    });

    // Set active navigation link based on current page
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Scroll animation function
    function animateOnScroll() {
        const sections = document.querySelectorAll('section:not(.hero)');
        const windowHeight = window.innerHeight;
        const windowTop = window.scrollY;
        const windowBottom = windowTop + windowHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            // Check if section is in viewport
            if (sectionBottom >= windowTop && sectionTop <= windowBottom) {
                section.classList.add('visible');
            }
        });
    }

    // Initialize scroll animations
    animateOnScroll();

    // Set active nav link on page load
    setActiveNavLink();

    // Animate stats counting
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number, .community-stat-number, .contact-stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(timer);
                    current = target;
                }
                stat.textContent = Math.floor(current) + (stat.textContent.includes('%') ? '%' : '+');
            }, 20);
        });
    }

    // Initialize stats animation when in view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    });

    const statsSection = document.querySelector('.stats, .community-stats, .contact-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Certificate Verification System
    const verifyBtn = document.getElementById('verify-btn');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', function() {
            const certificateCode = document.getElementById('certificate-code').value.trim();
            const resultDiv = document.getElementById('verification-result');
            
            if (!certificateCode) {
                alert('Please enter a certificate code');
                return;
            }
            
            // Simulate API call with sample data
            const certificateData = getCertificateData(certificateCode);
            
            if (certificateData) {
                // Display certificate details
                document.getElementById('student-name').textContent = certificateData.studentName;
                document.getElementById('cert-code').textContent = certificateData.certificateCode;
                document.getElementById('program').textContent = certificateData.program;
                document.getElementById('completion-date').textContent = certificateData.completionDate;
                document.getElementById('department').textContent = certificateData.department;
                document.getElementById('college').textContent = certificateData.college;
                document.getElementById('grade').textContent = certificateData.grade;
                document.getElementById('status').textContent = certificateData.status;
                
                // Update status color based on validity
                const statusElement = document.getElementById('status');
                if (certificateData.status === 'Valid') {
                    statusElement.style.color = 'var(--success)';
                    statusElement.style.fontWeight = '600';
                } else {
                    statusElement.style.color = 'var(--danger)';
                    statusElement.style.fontWeight = '600';
                }
                
                // Show download button for valid certificates
                const downloadBtn = document.getElementById('download-btn');
                if (downloadBtn) {
                    if (certificateData.status === 'Valid') {
                        downloadBtn.style.display = 'inline-block';
                    } else {
                        downloadBtn.style.display = 'none';
                    }
                }
                
                // Show result with animation
                resultDiv.style.display = 'block';
                setTimeout(() => {
                    resultDiv.style.opacity = '1';
                    resultDiv.style.transform = 'translateY(0)';
                }, 100);
                
                // Add smooth scroll to result
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                alert('Certificate not found. Please check the code and try again.');
                if (resultDiv) {
                    resultDiv.style.display = 'none';
                }
            }
        });
    }

    // Download certificate functionality
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Certificate download functionality would be implemented here. In a real application, this would generate and download a PDF certificate.');
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Smooth scrolling for anchor links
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

    // Add floating animation to random elements
    const floatingElements = document.querySelectorAll('.portfolio-item, .team-member, .benefit-card');
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
        el.classList.add('floating');
    });

    // Sample certificate data
    function getCertificateData(code) {
        const certificates = {
            'ESP20230001': {
                studentName: 'Alex Johnson',
                certificateCode: 'ESP20230001',
                program: 'Advanced Data Science',
                completionDate: 'June 15, 2023',
                department: 'Computer Science',
                college: 'Tech University',
                grade: 'A+',
                status: 'Valid'
            },
            'ESP20230002': {
                studentName: 'Maria Garcia',
                certificateCode: 'ESP20230002',
                program: 'Machine Learning Fundamentals',
                completionDate: 'May 28, 2023',
                department: 'Artificial Intelligence',
                college: 'Innovation Institute',
                grade: 'A',
                status: 'Valid'
            }
        };
        
        return certificates[code] || null;
    }
});