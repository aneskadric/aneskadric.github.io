
// =========================================
// ANES KADRIC - PORTFOLIO FUNCTIONALITY
// =========================================

// Get the main HTML element and theme button
const root = document.documentElement;
const button = document.querySelector("#theme");

// Check if a theme was previously saved
let savedTheme;

try {
    savedTheme = localStorage.getItem("ak-theme");
} catch {
    savedTheme = null;
}

// Use the saved theme or the visitor's system preference
const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

root.dataset.theme = savedTheme ||
    (prefersDark ? "dark" : "light");

// Update the dark mode button
function updateThemeButton() {

    if (!button) {
        return;
    }

    const isDark = root.dataset.theme === "dark";

    button.textContent = isDark ? "☀" : "☾";

    button.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    button.title = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";
}

// Update button when the page loads
updateThemeButton();

// Toggle between light mode and dark mode
if (button) {

    button.addEventListener("click", function () {

        if (root.dataset.theme === "dark") {
            root.dataset.theme = "light";
        } else {
            root.dataset.theme = "dark";
        }

        // Save the selected theme
        try {
            localStorage.setItem(
                "ak-theme",
                root.dataset.theme
            );
        } catch {
            // Continue if local storage is unavailable
        }

        updateThemeButton();
    });
}

// =========================================
// IMAGE FALLBACK HANDLING
// =========================================

// Check images with an alternative file path
document.querySelectorAll("img[data-alt]").forEach(function (img) {

    function fallback() {

        // Try the alternative image path
        if (!img.dataset.tried) {

            img.dataset.tried = "true";
            img.src = img.dataset.alt;

        } else {

            // Display alternative text if both paths fail
            const placeholder = document.createElement("p");

            placeholder.textContent = img.alt;
            placeholder.style.padding = "90px 20px";

            img.replaceWith(placeholder);
        }
    }

    img.addEventListener("error", fallback);

    // Check whether the image already failed to load
    if (img.complete && !img.naturalWidth) {
        fallback();
    }
});
