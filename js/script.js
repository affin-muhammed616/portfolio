/* =========================================================
   AFFIN / DEV — Vanilla JavaScript interactions
   Beginner-friendly: each feature is kept in its own section.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  // Mobile navigation: open/close the menu and update accessibility state.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth scrolling is enabled in CSS. Highlight the section in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));

  // Reveal cards and content as they enter the viewport.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

  // Typing animation: cycles through topics the student is exploring.
  const typingText = document.getElementById("typingText");
  const topics = ["Python", "web development", "data analytics", "creative technology"];
  let topicIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeNext() {
    const currentTopic = topics[topicIndex];
    typingText.textContent = currentTopic.slice(0, characterIndex);

    if (!deleting && characterIndex < currentTopic.length) {
      characterIndex++;
      setTimeout(typeNext, 95);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeNext, 1150);
    } else if (characterIndex > 0) {
      characterIndex--;
      setTimeout(typeNext, 45);
    } else {
      deleting = false;
      topicIndex = (topicIndex + 1) % topics.length;
      setTimeout(typeNext, 250);
    }
  }
  typeNext();

  // Dark/light mode. The preference is saved in the browser.
  const savedTheme = localStorage.getItem("affin-portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
  }
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("affin-portfolio-theme", isLight ? "light" : "dark");
  });

  // Scroll effects: progress line and back-to-top button.
  function updateScrollUI() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }
  window.addEventListener("scroll", updateScrollUI);
  updateScrollUI();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Contact form validation only. No message is sent without a backend.
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFeedback("Please complete every field before continuing.", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showFeedback("Please enter a valid email address.", "error");
      return;
    }
    showFeedback("Looks good! This is a front-end demo; connect a backend to receive messages.", "success");
    contactForm.reset();
  });

  function showFeedback(message, state) {
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${state}`;
  }

  // Current year in the footer.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Placeholder links are intentionally prevented from jumping to the page top.
  // Replace each href="#" with a real GitHub, certificate or proof URL.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this placeholder with your real project, certificate or proof link.");
      }
    });
  });
});
