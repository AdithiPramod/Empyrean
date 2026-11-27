(function () {
    var saved = null;
    try { saved = localStorage.getItem("empyreanTheme"); } catch (e) {}
    if (!saved) saved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = saved;
})();

function toast(msg, ms) {
    var wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
        el.classList.add("out");
        setTimeout(function () { el.remove(); }, 380);
    }, ms || 3000);
}

var Fav = {
    key: "empyreanFavourites",
    all: function () {
        try {
            var raw = JSON.parse(localStorage.getItem(this.key)) || [];
            return raw.map(function (x) {
                return typeof x === "string" ? { name: x, type: "object" } : x;
            });
        } catch (e) { return []; }
    },
    save: function (list) {
        try { localStorage.setItem(this.key, JSON.stringify(list)); } catch (e) {}
    },
    has: function (name) {
        return this.all().some(function (x) { return x.name === name; });
    },
    add: function (item) {
        var list = this.all();
        if (list.some(function (x) { return x.name === item.name; })) {
            toast(item.name + " is already in your collection.");
            return false;
        }
        list.push(item);
        this.save(list);
        toast(item.name + " added to your collection.");
        return true;
    },
    remove: function (name) {
        this.save(this.all().filter(function (x) { return x.name !== name; }));
    },
    /* Builds a destination that the target page can always resolve. */
    link: function (item) {
        if (item.type === "planet") {
            var slug = item.name.toLowerCase().replace(/\s+/g, "-");
            return "planets.html#planet-" + encodeURIComponent(slug);
        }
        if (item.type === "star") {
            var q = "star=" + encodeURIComponent(item.name);
            if (item.constellation) q += "&con=" + encodeURIComponent(item.constellation);
            return "sky.html?" + q;
        }
        return "sky.html";
    }
};

document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("themeToggle");
    function paint() {
        if (!toggle) return;
        var dark = document.documentElement.dataset.theme === "dark";
        var icon = toggle.querySelector(".tt-icon");
        var label = toggle.querySelector(".tt-label");
        if (icon) icon.textContent = dark ? "☀" : "☾";
        if (label) label.textContent = dark ? "LIGHT" : "DARK";
        toggle.setAttribute("aria-pressed", String(dark));
        toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (toggle) {
        toggle.addEventListener("click", function () {
            var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem("empyreanTheme", next); } catch (e) {}
            paint();
        });
        paint();
    }

    var header = document.getElementById("siteHeader");
    var bar = document.getElementById("progressBar");
    var top = document.getElementById("toTop");
    var ticking = false;

    function onScroll() {
        var y = window.scrollY;
        if (header) header.classList.toggle("scrolled", y > 20);
        if (bar) {
            var h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
        }
        if (top) top.classList.toggle("show", y > 700);
        ticking = false;
    }
    window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    if (top) top.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    var btn = document.getElementById("menuBtn");
    var nav = document.getElementById("navbar");
    if (btn && nav) {
        btn.addEventListener("click", function () {
            var open = nav.classList.toggle("open");
            btn.setAttribute("aria-expanded", open);
            btn.textContent = open ? "✕ CLOSE" : "☰ MENU";
        });
        nav.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function () {
                nav.classList.remove("open");
                btn.setAttribute("aria-expanded", "false");
                btn.textContent = "☰ MENU";
            });
        });
    }

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });

    var canvas = document.getElementById("starCanvas");
    if (canvas) {
        var ctx = canvas.getContext("2d");
        var stars = [], w, h, last = 0;
        function size() {
            var r = canvas.parentElement.getBoundingClientRect();
            w = canvas.width = r.width;
            h = canvas.height = r.height;
            stars = [];
            var n = Math.min(90, Math.floor(w * h / 14000));
            for (var i = 0; i < n; i++) {
                stars.push({
                    x: Math.random() * w, y: Math.random() * h,
                    r: Math.random() * 1.4 + 0.3, v: Math.random() * 0.3 + 0.1,
                    a: Math.random() * 0.6 + 0.2
                });
            }
        }
        function draw(t) {
            requestAnimationFrame(draw);
            if (t - last < 33) return;
            last = t;
            ctx.clearRect(0, 0, w, h);
            for (var i = 0; i < stars.length; i++) {
                var s = stars[i];
                s.y -= s.v;
                if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, 6.2832);
                ctx.fillStyle = "rgba(200,230,255," + s.a + ")";
                ctx.fill();
            }
        }
        size();
        requestAnimationFrame(draw);
        window.addEventListener("resize", size);
        document.querySelectorAll(".hero h1 span").forEach(function (s, i) {
            s.style.animationDelay = (0.18 + i * 0.05) + "s";
        });
    }
});