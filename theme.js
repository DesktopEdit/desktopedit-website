(() => {
    const root = document.documentElement;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    let preferred;
    try {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") preferred = saved;
    } catch {
        // The browser may disable storage.
    }
    if (preferred) root.dataset.theme = preferred;

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.querySelector("#theme-toggle");
        const icon = button.querySelector(".icon");
        const label = button.querySelector(".label");
        const themeColors = document.querySelectorAll('meta[name="theme-color"]');
        const isDark = () => preferred ? preferred === "dark" : system.matches;
        const render = () => {
            const dark = isDark();
            icon.textContent = dark ? "☀" : "☾";
            label.textContent = dark ? "Light mode" : "Dark mode";
            button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
            if (preferred) {
                for (const meta of themeColors) meta.content = dark ? "#11110f" : "#faf8f0";
            }
        };
        button.addEventListener("click", () => {
            preferred = isDark() ? "light" : "dark";
            root.dataset.theme = preferred;
            try {
                localStorage.setItem("theme", preferred);
            } catch {
                // The current page still uses the selected theme.
            }
            render();
        });
        system.addEventListener("change", render);
        render();
        button.hidden = false;
    });
})();
