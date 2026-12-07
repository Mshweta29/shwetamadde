// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("show");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.innerHTML = "&#9776;";
}

menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
});

// Close The Menu After Clicking A Link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Highlight The Link Of The Section You Are Viewing
const menuItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;

    menuItems.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

menuItems.forEach(function (link) {
  const section = document.querySelector(link.getAttribute("href"));

  if (section) {
    sectionObserver.observe(section);
  }
});

// The hero has no menu link, so watching it clears the highlight at the top of the page
sectionObserver.observe(document.getElementById("home"));
