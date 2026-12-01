// The Last Gift to Earth — site interactions
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Mobile menu ----------
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
  }

  // ---------- "Toolkit Steps" dropdown (click / keyboard) ----------
  document.querySelectorAll(".has-dropdown").forEach((item) => {
    const btn = item.querySelector(".dropdown-toggle");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".has-dropdown.open").forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
        item.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-dropdown.open").forEach((item) => item.classList.remove("open"));
    if (toggle && nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });

  // ---------- Checklist with saved progress ----------
  const STORAGE_KEY = "lastgift-checklist";
  const boxes = document.querySelectorAll("[data-check]");
  if (boxes.length) {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (_) { saved = {}; }

    const bar = document.querySelector("[data-progress-bar]");
    const text = document.querySelector("[data-progress-text]");
    const update = () => {
      const done = [...boxes].filter((b) => b.checked).length;
      if (bar) bar.style.width = `${(done / boxes.length) * 100}%`;
      if (text) text.textContent = `${done} of ${boxes.length}`;
    };
    const persist = () => {
      const state = {};
      boxes.forEach((b) => { if (b.checked) state[b.dataset.check] = true; });
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* storage unavailable */ }
    };

    boxes.forEach((b) => {
      b.checked = !!saved[b.dataset.check];
      b.addEventListener("change", () => { persist(); update(); });
    });

    const reset = document.querySelector("[data-reset-checklist]");
    if (reset) reset.addEventListener("click", () => {
      boxes.forEach((b) => (b.checked = false));
      persist(); update();
    });
    update();
  }

  // ---------- Folder tabs (Learn page: greener options) ----------
  document.querySelectorAll("[data-tabs]").forEach((folder) => {
    const tabs = [...folder.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
      // keep the active tab visible in the (horizontally scrollable) tab row without moving the page
      const bar = tabs[i].parentElement, tb = tabs[i];
      if (tb.offsetLeft < bar.scrollLeft || tb.offsetLeft + tb.offsetWidth > bar.scrollLeft + bar.clientWidth) {
        bar.scrollLeft = tb.offsetLeft - 12;
      }
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, false));
      t.addEventListener("keydown", (e) => {
        const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select((map[e.key] + tabs.length) % tabs.length, true);
      });
    });
    // Open a specific folder from the URL, e.g. learn.html#option-composting
    const fromHash = tabs.findIndex((t) => location.hash === "#option-" + t.id.replace("tab-", ""));
    const preset = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    select(fromHash >= 0 ? fromHash : Math.max(preset, 0), false);
    if (fromHash >= 0) folder.closest("section").scrollIntoView({ block: "start" });
    // Same-page menu clicks (e.g. "What is green burial?" while already on learn.html)
    window.addEventListener("hashchange", () => {
      const i = tabs.findIndex((t) => location.hash === "#option-" + t.id.replace("tab-", ""));
      if (i >= 0) { select(i, false); folder.closest("section").scrollIntoView({ block: "start" }); }
    });
  });

  // ---------- Reading progress bar (only on long pages) ----------
  const prog = document.querySelector(".read-progress");
  if (prog) {
    const bar = prog.querySelector("span");
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const long = document.documentElement.scrollHeight > window.innerHeight * 5;
      prog.classList.toggle("is-on", long);
      bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  // ---------- Fade-in on scroll ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Home: "a question to sit with" chips ----------
  document.querySelectorAll("[data-chips]").forEach((group) => {
    const answer = group.parentElement.querySelector(".answer");
    group.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        group.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        if (answer) answer.innerHTML = chip.dataset.answer;
      });
    });
  });

  // ---------- Learn: copy a conversation starter ----------
  const toast = document.querySelector(".toast");
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.parentElement.querySelector("p").textContent.replace(/^"|"$/g, "");
      try { await navigator.clipboard.writeText(text); } catch (_) { /* clipboard blocked */ }
      btn.textContent = "Copied";
      if (toast) { toast.textContent = "Copied. Now go start that conversation."; toast.classList.add("show"); }
      setTimeout(() => { btn.textContent = "Copy"; if (toast) toast.classList.remove("show"); }, 1800);
    });
  });

  // ---------- Footer year ----------
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
});
