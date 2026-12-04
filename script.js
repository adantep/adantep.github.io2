document.addEventListener("DOMContentLoaded", () => {
  // Automatically hides images that are missing or fail to load
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
    });
  });

  // Highlights the active navigation link based on scroll position
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.style.color = link.getAttribute("href") === `#${currentId}` ? "#c2185b" : "";
    });
  });
});
