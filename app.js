/**
 * Premium E-Portfolio Interactivity Engine
 * Author: Riya Kalage E-Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Theme Configuration (Dark / Light Mode)
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Retrieve previous choice or system setting
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    body.classList.add('dark');
  } else {
    body.classList.remove('dark');
  }

  // Toggle Theme Click Event
  themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Brief animation feedback
    themeToggleBtn.style.transform = 'scale(0.85) rotate(45deg)';
    setTimeout(() => {
      themeToggleBtn.style.transform = '';
    }, 200);
  });

  // ==========================================
  // 2. Responsive Mobile Drawer Navigation Menu
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-links a');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navLinksList.classList.toggle('open');
  });

  // Close mobile navigation drawer when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navLinksList.classList.remove('open');
    });
  });

  // ==========================================
  // 3. Scroll Operations (Navbar, Progress, Reveal)
  // ==========================================
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const revealElements = document.querySelectorAll('.reveal');
  const skillBarFills = document.querySelectorAll('.skill-bar-fill');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a, .footer-nav a');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // 3a. Sticky Header shrink class
    if (scrollTop > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 3b. Scroll Progress Indicator Bar
    if (docHeight > 0) {
      const scrollPct = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${scrollPct}%`;
    }

    // 3c. Scroll Reveal Entrance Animations
    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 120; // threshold px
      if (elementTop < window.innerHeight - elementVisible) {
        el.classList.add('active');
      }
    });

    // 3d. Dynamic Skill Bar Load on view
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      const skillsTop = skillsSection.getBoundingClientRect().top;
      if (skillsTop < window.innerHeight - 100) {
        skillBarFills.forEach(bar => {
          const targetWidth = bar.getAttribute('data-width');
          bar.style.width = targetWidth;
        });
      }
    }

    // 3e. Current Navigation Link Active State highlighting
    let currentActive = 'home';
    sections.forEach(sec => {
      const secTop = sec.offsetTop;
      const secHeight = sec.clientHeight;
      if (scrollTop >= secTop - 200) {
        currentActive = sec.getAttribute('id');
      }
    });

    links.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${currentActive}`) {
        a.classList.add('active');
      }
    });
  };

  // Attach window scroll listener
  window.addEventListener('scroll', handleScroll);
  // Run once initially to load items in viewport
  handleScroll();

  // ==========================================
  // 4. Typewriter Headline Loop
  // ==========================================
  const typewriterElement = document.getElementById('hero-title-type');
  const titles = [
    'Student at Reva University',
    'Aspiring Software Developer',
    'Frontend Enthusiast',
    'Creative Thinker'
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const typeEffect = () => {
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
      // Deleting letters
      typewriterElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // speed up deleting
    } else {
      // Typing letters
      typewriterElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // standard typing speed
    }

    // If typing is complete, wait and then start deleting
    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full string
    } 
    // If deleting is complete, move to next title
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 500; // Pause before typing next title
    }

    setTimeout(typeEffect, typingSpeed);
  };

  // Init typewriter
  setTimeout(typeEffect, 1000);

  // ==========================================
  // 5. Projects Filter Gallery
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states on filter buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Hide with dynamic transition animation
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 6. Contact Form Validation & Success Toast
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status-message');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Basic Validation Checks
    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Success Mock Trigger
    showStatus('Sending your message... ✉️', 'success');
    
    // Simulate API request delay
    setTimeout(() => {
      showStatus(`Thank you, ${name}! Your message has been sent successfully. I will get back to you soon.`, 'success');
      contactForm.reset();
    }, 1500);
  });

  const showStatus = (msg, type) => {
    formStatus.textContent = msg;
    formStatus.className = 'form-status'; // Reset classes
    
    if (type === 'success') {
      formStatus.classList.add('success');
    } else if (type === 'error') {
      formStatus.classList.add('error');
    }
  };

  // Update Footer Year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});
