function updateProgress() {
    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;

    const scrollableHeight = pageHeight - windowHeight;
    const progress = scrollableHeight > 0
        ? (scrollTop / scrollableHeight) * 100
        : 0;

    document.getElementById("progress-bar").style.width = progress + "%";
}

// Update progress when the reader scrolls or resizes the window
window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);
window.addEventListener("load", updateProgress);

updateProgress();