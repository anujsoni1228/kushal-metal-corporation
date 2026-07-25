/* ============================================================
   Kushal Metal Corporation — Interactions (vanilla JS)
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ---------- Navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMenu = () => {
    mobileMenu.classList.add("hidden");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };

  menuBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    menuBtn.classList.toggle("open", !isHidden);
    menuBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  document.querySelectorAll("#mobileMenu a").forEach((link) =>
    link.addEventListener("click", closeMenu)
  );

  document.addEventListener("click", (e) => {
    if (
      !mobileMenu.classList.contains("hidden") &&
      !mobileMenu.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ---------- Smooth scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ---------- Product filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#productGrid .product-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.cat === filter;
        card.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------- Contact form ---------- */
  const form = document.getElementById("enquiryForm");
  const successMsg = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const name = document.getElementById("name").value.trim();
      successMsg.textContent =
        "✅ Thank you, " + name + "! Your enquiry has been received. We'll get back to you shortly.";
      successMsg.classList.remove("hidden");
      alert(
        "Thank you, " + name +
          "! Your enquiry has been submitted successfully. Kushal Metal Corporation will contact you soon."
      );
      form.reset();
      setTimeout(() => successMsg.classList.add("hidden"), 6000);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    "#about .feature-card, .product-card, .gallery-item, .social-card, .inv-stat, .section-title"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Animate inventory bars when visible ---------- */
  const bars = document.querySelectorAll(".bar span");
  bars.forEach((bar) => {
    const target = bar.style.width;
    bar.style.width = "0";
    bar.dataset.target = target;
  });
  if ("IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const span = entry.target;
            span.style.transition = "width 1.1s ease";
            span.style.width = span.dataset.target;
            barObserver.unobserve(span);
          }
        });
      },
      { threshold: 0.5 }
    );
    bars.forEach((bar) => barObserver.observe(bar));
  } else {
    bars.forEach((bar) => (bar.style.width = bar.dataset.target));
  }
});
