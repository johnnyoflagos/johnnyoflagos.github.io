const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector("#nav-links");

function setMenu(open, returnFocus = false) {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));

  if (returnFocus) toggle.focus();
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") === "false");
});

links.addEventListener("click", (event) => {
  if (!event.target.closest("a") || toggle.getAttribute("aria-expanded") !== "true") return;

  const target = document.querySelector(event.target.closest("a").hash);
  setMenu(false);
  if (target) {
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false, true);
  }
});

matchMedia("(max-width: 48rem)").addEventListener("change", () => setMenu(false));
document.documentElement.classList.add("js");

const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll(".work-card")];
const otherWork = document.querySelector(".other-work");
const status = document.querySelector("#filter-status");

function updateProjects() {
  const url = new URL(location.href);
  const requested = url.hash === "#havenora" ? "all" : url.searchParams.get("work");
  const active = buttons.find((button) => button.dataset.filter === requested) ?? buttons[0];

  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button === active));
  }

  const category = active.dataset.filter;
  const visible = projects.filter((project) => {
    project.hidden = category !== "all" && project.dataset.category !== category;
    return !project.hidden;
  });

  otherWork.hidden = !visible.some((project) => otherWork.contains(project));
  status.textContent = visible.length === 1 ? "1 project shown" : `${visible.length} projects shown`;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;

  const url = new URL(location.href);
  if (url.hash === "#havenora") url.hash = "#work";
  if (button.dataset.filter === "all") url.searchParams.delete("work");
  else url.searchParams.set("work", button.dataset.filter);

  history.pushState(null, "", url);
  updateProjects();
});

document.querySelector(".feature-link").addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const url = new URL(location.href);
  if (!url.searchParams.has("work")) return;

  event.preventDefault();
  url.searchParams.delete("work");
  url.hash = "#havenora";
  history.pushState(null, "", url);
  updateProjects();
  const featuredProject = document.querySelector("#havenora");
  featuredProject.focus({ preventScroll: true });
  featuredProject.scrollIntoView();
});

window.addEventListener("popstate", updateProjects);
updateProjects();
filters.hidden = false;
