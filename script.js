/*------------------------Navigation---------------------------------------------*/
const hamburgerButton = document.querySelector(".nav-toggler");
const navigation = document.querySelector(".nav");
hamburgerButton.addEventListener("click", toggleNav);

function toggleNav() {
  hamburgerButton.classList.toggle("active");
  navigation.classList.toggle("active");
}

/*------------------------Darkmode---------------------------------------------*/
const darkModeButton = document.querySelectorAll(".darkmode");
const sunIcon = document.querySelectorAll(".sun");
const moonIcon = document.querySelectorAll(".moon");
darkModeButton.forEach(button => {
  button.addEventListener("click", toggleDarkMode);
});

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    sunIcon.forEach(icon => {
        icon.style.display = document.body.classList.contains("dark") ? "block" : "none";
    });
    moonIcon.forEach(icon => {
        icon.style.display = document.body.classList.contains("dark") ? "none" : "block";
    });
}
/*------------------------Pop bubble-------------------------------*/
const bubble = document.querySelectorAll(".bubble");
bubble.forEach(b => {
  b.addEventListener("click", () => {
    b.classList.add("clicked");
    setTimeout(function () {
      b.classList.remove("bubble");
    }, 100);
  });
});
/*------------------------Scroll to top-------------------------------*/
const scrollToTopButton = document.querySelector(".scroll-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    scrollToTopButton.style.display = "block";
  } else {    scrollToTopButton.style.display = "none";
  }
});
scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});