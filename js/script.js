const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".portfolio-card");
const noProjects = document.getElementById("noProjects");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;
    let visibleProjects = 0;

    projectCards.forEach((card) => {
      const projectCategory = card.dataset.category;

      if (selectedCategory === "all" || selectedCategory === projectCategory) {
        card.style.display = "block";
        visibleProjects++;
      } else {
        card.style.display = "none";
      }
    });

    // Show empty state if no projects found
    noProjects.style.display = visibleProjects === 0 ? "block" : "none";
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
