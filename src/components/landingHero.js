export function createLandingHero() {
    const hero = document.createElement("div");
    hero.className = "landing-hero";

    const content = document.createElement("div");
    content.className = "landing-hero-content";

    const heroMeta = document.createElement("div");
    heroMeta.className = "landing-hero-meta";

    const themeToggle = document.createElement("button");
    themeToggle.className = "landing-theme-toggle";
    themeToggle.type = "button";
    themeToggle.href = "#home";
    // themeToggle.disabled = true;
    themeToggle.textContent = "Home";
    themeToggle.setAttribute("aria-label", "Light Mode");
    themeToggle.setAttribute("aria-pressed", "false");

    // Dark mode toggle is temporarily disabled.
    /*
    const setToggleLabel = () => {
        const isDarkMode = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode";
        themeToggle.setAttribute("aria-label", themeToggle.textContent);
        themeToggle.setAttribute("aria-pressed", String(isDarkMode));
    };

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const nextTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
        localStorage.setItem("cat-window-theme", nextTheme);
        setToggleLabel();
    });

    setToggleLabel();
    */

    const title = document.createElement("h1");
    title.textContent = "Welcome to The Cat Window";

    const subtitle = document.createElement("p");
    subtitle.textContent = "A bright, cozy cat corner for stories, practical care tips, and adorable photo galleries from everyday feline life.";

    const ctaRow = document.createElement("div");
    ctaRow.className = "landing-hero-cta-row";

    const primaryCta = document.createElement("a");
    primaryCta.className = "landing-cta";
    primaryCta.href = "#gallery";
    primaryCta.textContent = "Open Gallery";

    const secondaryCta = document.createElement("a");
    secondaryCta.className = "landing-cta landing-cta-secondary";
    secondaryCta.href = "#blog";
    secondaryCta.textContent = "Read Blog";

    const imageWrap = document.createElement("div");
    imageWrap.className = "landing-hero-media";

    const image = document.createElement("img");
    image.src = "/hero-placeholder.svg";
    image.alt = "Cat portrait in a soft illustrated frame";
    image.loading = "lazy";

    ctaRow.appendChild(primaryCta);
    ctaRow.appendChild(secondaryCta);
    heroMeta.appendChild(themeToggle);
    content.appendChild(heroMeta);
    content.appendChild(title);
    content.appendChild(subtitle);
    content.appendChild(ctaRow);
    imageWrap.appendChild(image);

    hero.appendChild(content);
    hero.appendChild(imageWrap);

    return hero;
}