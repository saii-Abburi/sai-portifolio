document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');
  const resumeBtn = document.getElementById('resumeBtn');

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      hamburgerBtn.classList.toggle('is-active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        hamburgerBtn.classList.remove('is-active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModal = document.getElementById('closeResumeModal');
  const dismissResumeBtn = document.getElementById('dismissResumeBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  function toggleResumeModal(open) {
    if (!resumeModal) return;
    resumeModal.classList.toggle('is-open', open);
  }

  if (resumeBtn) {
    resumeBtn.addEventListener('click', (event) => {
      event.preventDefault();
      toggleResumeModal(true);
    });
  }

  if (closeResumeModal) {
    closeResumeModal.addEventListener('click', () => toggleResumeModal(false));
  }

  if (dismissResumeBtn) {
    dismissResumeBtn.addEventListener('click', () => toggleResumeModal(false));
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) toggleResumeModal(false);
    });
  }

  // =========================================
  // DSA ANIMATED COUNTERS (IntersectionObserver)
  // =========================================
  const dsaNumbers = document.querySelectorAll('.dsa-number[data-target]');
  if (dsaNumbers.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target) || 0;
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const start = performance.now();

          function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const current = Math.floor(progress * target);
            el.textContent = `${current}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = `${target}${suffix}`;
            }
          }

          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );

    dsaNumbers.forEach((el) => observer.observe(el));
  }

  // =========================================
  // CREDENTIAL / ACHIEVEMENT VERIFICATION MODAL
  // =========================================
  const verifyData = {
    aws: {
      title: 'AWS Academy Graduate — Cloud Foundations',
      desc: 'Completed AWS Academy Cloud Foundations covering core AWS compute, storage, database, networking, and IAM security architecture.',
      skills: ['AWS EC2', 'Amazon S3', 'DynamoDB', 'IAM', 'Cloud Architecture'],
      link: 'https://www.credly.com/'
    },
    btech: {
      title: 'B.Tech CSE (AI & ML) — 9.24 CGPA',
      desc: 'Pursuing Bachelor of Technology in Computer Science & Engineering (AI & ML) at R.V.R. & J.C. College of Engineering, Guntur (2023–2027).',
      skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'AI & ML'],
      link: 'https://www.linkedin.com/in/abburi-sai-praveen-4b9975297/'
    },
    mpc: {
      title: 'Intermediate (MPC) — 981 / 1000',
      desc: 'Completed Higher Secondary Education in Mathematics, Physics, and Chemistry at Vagdevi Junior College (2021–2023) with 98.1%.',
      skills: ['Mathematics', 'Physics', 'Chemistry'],
      link: 'https://www.linkedin.com/in/abburi-sai-praveen-4b9975297/'
    }
  };

  const verifyModal = document.getElementById('verifyModal');
  const verifyModalTitle = document.getElementById('verifyModalTitle');
  const verifyModalDesc = document.getElementById('verifyModalDesc');
  const verifyModalSkills = document.getElementById('verifyModalSkills');
  const verifyModalLink = document.getElementById('verifyModalLink');
  const closeVerifyModal = document.getElementById('closeVerifyModal');
  const dismissVerifyBtn = document.getElementById('dismissVerifyBtn');

  document.querySelectorAll('.cert-clickable[data-verify]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = verifyData[btn.dataset.verify];
      if (!info || !verifyModal) return;
      verifyModalTitle.textContent = info.title;
      verifyModalDesc.textContent = info.desc;
      verifyModalSkills.innerHTML = info.skills.map((s) => `<span class="tech-tag">${s}</span>`).join('');
      verifyModalLink.href = info.link;
      verifyModal.classList.add('is-open');
    });
  });

  [closeVerifyModal, dismissVerifyBtn].forEach((btn) => {
    if (btn && verifyModal) {
      btn.addEventListener('click', () => verifyModal.classList.remove('is-open'));
    }
  });

  if (verifyModal) {
    verifyModal.addEventListener('click', (e) => {
      if (e.target === verifyModal) verifyModal.classList.remove('is-open');
    });
  }

  // =========================================
  // INTERACTIVE CONTACT FORM
  // =========================================
  const contactForm = document.getElementById('contactForm');
  const contactToast = document.getElementById('contactToast');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      if (!name || !email || !message) return;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:saipraveenabburi7@gmail.com?subject=${subject}&body=${body}`;

      if (contactToast) {
        contactToast.textContent = `Opening email client for ${name}... ✓`;
        contactToast.classList.add('is-visible');
        setTimeout(() => contactToast.classList.remove('is-visible'), 3500);
      }
      contactForm.reset();
    });
  }

  // =========================================
  // PHASE 2: FEATURED PROJECTS CAROUSEL
  // =========================================
  const projects = [
    {
      badge: '01 / 03',
      previewTitle: 'HOSPITALFLOW',
      title: 'HospitalFlow',
      desc: 'AI-powered hospital workflow platform with REST APIs, analytics, and route-level RBAC for admins, doctors, and staff—cutting manual inter-department coordination by 70%.',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase'],
      github: 'https://github.com/saii-Abburi/Inter-department-automation',
      demo: 'https://hospital-automation-git-master-saiabburis-projects.vercel.app/'
    },
    {
      badge: '02 / 03',
      previewTitle: 'QUICKKART',
      title: 'QuickKart',
      desc: 'E-commerce platform for near-expiry products featuring dynamic discounting logic, real-time Firebase cart sync, and MongoDB schemas.',
      tags: ['React.js', 'Node.js', 'MongoDB', 'Firebase'],
      github: 'https://github.com/saii-Abburi/QuickKart',
      demo: 'https://quick-kart-phi.vercel.app/'
    },
    {
      badge: '03 / 03',
      previewTitle: 'EGUIDE',
      title: 'EGuide',
      desc: 'Full-stack LMS with class-scoped access to study materials and API-level RBAC for Class Reps and students, supporting 100+ active users.',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      github: 'https://github.com/saii-Abburi/E-Guide',
      demo: 'https://e-guide-4e170.web.app/'
    }
  ];

  let currentProjectIndex = 0;

  const projectBadge = document.getElementById('projectBadge');
  const projectPreviewTitle = document.getElementById('projectPreviewTitle');
  const projectTitle = document.getElementById('projectTitle');
  const projectDesc = document.getElementById('projectDesc');
  const projectTags = document.getElementById('projectTags');
  const projectGithub = document.getElementById('projectGithub');
  const projectDemo = document.getElementById('projectDemo');
  const prevProjectBtn = document.getElementById('prevProjectBtn');
  const nextProjectBtn = document.getElementById('nextProjectBtn');
  const dots = document.querySelectorAll('#carouselDots .dot');

  function renderProject(index) {
    const project = projects[index];
    if (!project || !projectTitle) return;

    projectBadge.textContent = project.badge;
    projectPreviewTitle.textContent = project.previewTitle;
    projectTitle.textContent = project.title;
    projectDesc.textContent = project.desc;
    projectGithub.href = project.github;
    projectDemo.href = project.demo;

    projectTags.innerHTML = project.tags
      .map((tag) => `<span class="tech-tag">${tag}</span>`)
      .join('');

    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === index);
    });
  }

  if (prevProjectBtn && nextProjectBtn) {
    prevProjectBtn.addEventListener('click', () => {
      currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
      renderProject(currentProjectIndex);
    });

    nextProjectBtn.addEventListener('click', () => {
      currentProjectIndex = (currentProjectIndex + 1) % projects.length;
      renderProject(currentProjectIndex);
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index);
      if (!Number.isNaN(idx)) {
        currentProjectIndex = idx;
        renderProject(currentProjectIndex);
      }
    });
  });

  // =========================================
  // PHASE 2: COPY EMAIL TO CLIPBOARD
  // =========================================
  const copyEmailBtns = document.querySelectorAll('#copyEmailBtn, #footerCopyEmailBtn');
  copyEmailBtns.forEach((btn) => {
    const defaultText = btn.textContent;
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'saipraveenabburi7@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'COPIED: ' + email + ' ✓';
        setTimeout(() => {
          btn.textContent = defaultText;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
});
