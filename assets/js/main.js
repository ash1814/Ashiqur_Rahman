/* ============================================================
   Ashiqur Rahman — Portfolio interactions
   Vanilla JS, no dependencies.
   ============================================================ */
(function () {
    "use strict";

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Sticky nav shadow on scroll ---------- */
    var nav = document.getElementById("nav");
    var toTop = document.getElementById("toTop");
    function onScroll() {
        var y = window.scrollY;
        if (nav) nav.classList.toggle("scrolled", y > 24);
        if (toTop) toTop.classList.toggle("show", y > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Back to top ---------- */
    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    }

    /* ---------- Mobile menu ---------- */
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    function closeMenu() {
        if (!links) return;
        links.classList.remove("open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
    if (toggle && links) {
        toggle.addEventListener("click", function () {
            var open = links.classList.toggle("open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        links.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", closeMenu);
        });
    }

    /* ---------- Rotating role text ---------- */
    var rotator = document.getElementById("rotator");
    if (rotator && !reduceMotion) {
        var roles = [
            "QA Automation Engineer",
            "Certified ScrumMaster®",
            "Test Strategist",
            "Automation Framework Builder"
        ];
        var r = 0, c = 0, deleting = false;
        function typeLoop() {
            var word = roles[r];
            rotator.textContent = word.substring(0, c);
            if (!deleting && c < word.length) {
                c++;
                setTimeout(typeLoop, 70);
            } else if (!deleting && c === word.length) {
                deleting = true;
                setTimeout(typeLoop, 1600);
            } else if (deleting && c > 0) {
                c--;
                setTimeout(typeLoop, 35);
            } else {
                deleting = false;
                r = (r + 1) % roles.length;
                setTimeout(typeLoop, 300);
            }
        }
        typeLoop();
    } else if (rotator) {
        rotator.textContent = "QA Automation Engineer";
    }

    /* ---------- Scroll reveal ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry, i) {
                if (entry.isIntersecting) {
                    var el = entry.target;
                    // subtle stagger for siblings entering together
                    setTimeout(function () { el.classList.add("in"); }, Math.min(i * 40, 160));
                    io.unobserve(el);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Project filters ---------- */
    var filters = document.getElementById("filters");
    var cards = document.querySelectorAll("#projectGrid .project-card");
    if (filters) {
        filters.addEventListener("click", function (e) {
            var btn = e.target.closest(".filter");
            if (!btn) return;
            filters.querySelectorAll(".filter").forEach(function (f) { f.classList.remove("active"); });
            btn.classList.add("active");
            var f = btn.getAttribute("data-filter");
            cards.forEach(function (card) {
                var match = f === "all" || card.getAttribute("data-category") === f;
                card.classList.toggle("hide", !match);
            });
        });
    }

    /* ---------- Contact form (mailto, zero-backend) ---------- */
    var form = document.getElementById("contactForm");
    var toast = document.getElementById("toast");
    var toastMsg = document.getElementById("toastMsg");
    var RECIPIENT = "talk2ashiq@gmail.com";

    function showToast(msg) {
        if (!toast) return;
        if (toastMsg && msg) toastMsg.textContent = msg;
        toast.classList.add("show");
        setTimeout(function () { toast.classList.remove("show"); }, 4000);
    }

    function setError(field, hasError) {
        var wrap = field.closest(".field");
        if (wrap) wrap.classList.toggle("invalid", hasError);
    }

    if (form) {
        var nameF = form.querySelector("#name");
        var emailF = form.querySelector("#email");
        var msgF = form.querySelector("#message");
        var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // validate on blur (not on keystroke)
        [nameF, emailF, msgF].forEach(function (f) {
            f.addEventListener("blur", function () { validateField(f); });
            f.addEventListener("input", function () {
                if (f.closest(".field").classList.contains("invalid")) validateField(f);
            });
        });

        function validateField(f) {
            var ok = true;
            if (f === emailF) ok = emailRe.test(f.value.trim());
            else ok = f.value.trim().length > 0;
            setError(f, !ok);
            return ok;
        }

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var vName = validateField(nameF);
            var vEmail = validateField(emailF);
            var vMsg = validateField(msgF);

            if (!(vName && vEmail && vMsg)) {
                // focus first invalid field
                var firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            var subject = "Portfolio enquiry from " + nameF.value.trim();
            var body =
                "Name: " + nameF.value.trim() + "\n" +
                "Email: " + emailF.value.trim() + "\n\n" +
                msgF.value.trim();

            var mailto = "mailto:" + RECIPIENT +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            showToast("Opening your email app…");
            window.location.href = mailto;
            form.reset();
        });
    }
})();
