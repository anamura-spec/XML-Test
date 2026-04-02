// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Animate headings
    const headings = document.querySelectorAll("h1");
    headings.forEach((h, index) => {
        h.style.animation = `slideIn 0.8s ease forwards`;
        h.style.animationDelay = `${index * 0.3}s`;
    });

    // Animate paragraphs (h4)
    const paragraphs = document.querySelectorAll("h4");
    paragraphs.forEach((p, index) => {
        p.style.opacity = 0;
        setTimeout(() => {
            p.style.animation = `fadeIn 0.8s ease forwards`;
        }, index * 200); // stagger effect
    });

    // Add sparkle effect to all emojis
    const emojis = document.querySelectorAll("h1, h4");
    emojis.forEach(el => {
        el.innerHTML = el.innerHTML.replace(/([\u231A-\u1F9FF])/g, '<span class="emoji-sparkle">$1</span>');
    });

    // Bounce effect for links (optional additional JS)
    const links = document.querySelectorAll("a");
    links.forEach(link => {
        link.addEventListener("mouseenter", () => {
            link.style.transform = "translateY(-5px) scale(1.05)";
        });
        link.addEventListener("mouseleave", () => {
            link.style.transform = "translateY(0) scale(1)";
        });
    });
});