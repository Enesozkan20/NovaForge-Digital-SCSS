const nav = document.querySelector(".nav_links");
const menuBtn = document.querySelector(".nav-menu-btn");
const menuIcon = document.querySelector("#menu-icon");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");

  //nav kisminin open classi icerip icermeme durumunu belirle
    const isOpen = nav.classList.contains("open");
    
    //isOpen degerine göre menuBtn'in icerisindeki ikonu belirle
    menuIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});
