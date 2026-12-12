// Start with the device setting unless the visitor has chosen a theme.
const theme = document.querySelector("#theme");
let darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
try {
    const saved = localStorage.getItem("theme");
    if (saved) darkMode = saved === "dark";
} catch {
    // The theme switch still works if the browser blocks storage.
}

function applyTheme() {
    document.documentElement.classList.toggle("dark", darkMode);
    theme.setAttribute("aria-pressed", darkMode);
    theme.title = darkMode ? "Use light mode" : "Use dark mode";
}

applyTheme();
theme.addEventListener("click", () => {
    darkMode = !darkMode;
    applyTheme();
    try {
        localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
        // Keep the choice for this visit only.
    }
});

// Each ellipse turns a little further to build the pattern beside the name.
const curves = document.querySelector("#curves");

for (let i = 0; i < 36; i++) {
    const ellipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    ellipse.setAttribute("rx", 115);
    ellipse.setAttribute("ry", 77);
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("transform", `translate(${(i - 17.5) * 4.2} 0) rotate(${i * 5})`);
    group.append(ellipse);
    curves.append(group);
}

// Change the layout without reloading the projects.
const projects = document.querySelector(".projects");
const viewButtons = document.querySelectorAll(".views button");

for (const button of viewButtons) {
    button.addEventListener("click", () => {
        projects.classList.toggle("list", button.id === "list");
        for (const view of viewButtons) {
            view.setAttribute("aria-pressed", view === button);
        }
    });
}

// The gallery data lives in pages.js. Only the selected page is shown.
const dialog = document.querySelector("dialog");
const screenshot = document.querySelector("#screenshot");
const pageLinks = document.querySelector("#page-links");
const pointer = document.querySelector("#pointer");
const examples = document.querySelector("#examples");
let currentProject;
let pageIndex;

function showPage(index) {
    const pages = galleries[currentProject];
    pageIndex = (index + pages.length) % pages.length;
    const page = pages[pageIndex];

    document.querySelector("#caption").textContent = `${pageIndex + 1} / ${pages.length}`;
    examples.replaceChildren();
    if (page.examples.length > 1) {
        for (const example of page.examples) {
            const button = document.createElement("button");
            button.textContent = example.topic;
            button.addEventListener("click", () => showExample(example));
            examples.append(button);
        }
    }
    showExample(page.examples[0]);

    for (const button of pageLinks.children) {
        button.setAttribute("aria-pressed", button === pageLinks.children[pageIndex]);
    }
    dialog.scrollTop = 0;
}

// A page can show several techniques, each with its own annotation.
function showExample(example) {
    const page = galleries[currentProject][pageIndex];
    for (const button of examples.children) {
        button.setAttribute("aria-pressed", button.textContent === example.topic);
    }
    screenshot.src = `images/screens/${currentProject}-${example.file}.png`;
    screenshot.alt = `${page.label} — ${example.title}. Open the full-size screenshot.`;
    document.querySelector("#full-size").href = screenshot.src;
    pointer.classList.toggle("from-left", example.point[0] > 85);
    pointer.style.left = example.point[0] + "%";
    pointer.style.top = example.point[1] + "%";

    document.querySelector("#page-title").textContent = example.title;
    document.querySelector("#detail").textContent = example.detail;
    document.querySelector("#source").textContent = example.source;
    // Use textContent so the browser displays the HTML instead of running it.
    dialog.querySelector("code").textContent = example.code;
    document.querySelector("#note").textContent = example.note;
}

function buildPageLinks() {
    pageLinks.replaceChildren();
    galleries[currentProject].forEach((page, index) => {
        const button = document.createElement("button");
        button.textContent = page.label;
        button.addEventListener("click", () => showPage(index));
        pageLinks.append(button);
    });
}

for (const link of document.querySelectorAll("[data-project]")) {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        currentProject = link.dataset.project;
        document.querySelector("#project-title").textContent = link.querySelector("h3").textContent;
        buildPageLinks();
        showPage(0);
        dialog.showModal();
    });
}

document.querySelector("#previous").addEventListener("click", () => showPage(pageIndex - 1));
document.querySelector("#next").addEventListener("click", () => showPage(pageIndex + 1));
dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPage(pageIndex - 1);
    if (event.key === "ArrowRight") showPage(pageIndex + 1);
});

// A click on the illustration pauses or resumes the rotating ellipses.
const motion = document.querySelector("#motion");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMotion(paused) {
    motion.classList.toggle("paused", paused);
    const action = paused ? "Play geometric animation" : "Pause geometric animation";
    motion.setAttribute("aria-label", action);
    motion.title = action;
}

setMotion(reducedMotion.matches);
motion.addEventListener("click", () => setMotion(!motion.classList.contains("paused")));
reducedMotion.addEventListener("change", () => setMotion(reducedMotion.matches));

// Animate each section once, when it first enters the viewport.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal");
                observer.unobserve(entry.target);
            }
        }
    });
    for (const item of document.querySelectorAll("article, .profile, footer")) {
        observer.observe(item);
    }
}
