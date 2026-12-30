// Dark-mode toggle + footer stamps (copyright year, "Last updated").
// The initial theme is applied by a tiny inline script in each page's <head>
// (prevents a flash of the wrong theme); this file wires the toggle button.
(function () {
    var root = document.documentElement;

    // ---- Theme toggle button (injected, so pages stay clean) ----
    var btn = document.createElement('button');
    btn.id = 'theme-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Toggle dark mode');

    function syncIcon() {
        var dark = root.getAttribute('data-theme') === 'dark';
        btn.textContent = dark ? '☀️' : '🌙';
    }
    syncIcon();

    btn.addEventListener('click', function () {
        var dark = root.getAttribute('data-theme') === 'dark';
        if (dark) {
            root.removeAttribute('data-theme');
            try { localStorage.setItem('theme', 'light'); } catch (e) {}
        } else {
            root.setAttribute('data-theme', 'dark');
            try { localStorage.setItem('theme', 'dark'); } catch (e) {}
        }
        syncIcon();
    });

    document.body.appendChild(btn);

    // ---- Back-to-top button (shown after scrolling down) ----
    var top = document.createElement('button');
    top.id = 'back-to-top';
    top.type = 'button';
    top.setAttribute('aria-label', 'Back to top');
    top.title = 'Back to top';
    top.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
    top.addEventListener('click', function () {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    document.body.appendChild(top);

    function syncTop() {
        top.classList.toggle('visible', window.scrollY > 400);
    }
    window.addEventListener('scroll', syncTop, { passive: true });
    syncTop();

    // ---- Footer copyright year (auto — always the current year) ----
    var yearSlot = document.querySelector('.copyright-year');
    if (yearSlot) yearSlot.textContent = new Date().getFullYear();

    // ---- Footer "Last updated" (auto — reflects the HTML file's mtime) ----
    var slot = document.querySelector('.last-updated');
    if (slot && document.lastModified) {
        var d = new Date(document.lastModified);
        if (!isNaN(d)) {
            slot.textContent = ' · Last updated ' +
                d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        }
    }
})();
