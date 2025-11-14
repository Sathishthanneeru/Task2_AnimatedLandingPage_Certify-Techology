
document.addEventListener("mousemove", (e) => {
  const title = document.querySelector(".title");
  let x = (window.innerWidth / 2 - e.clientX) / 20;
  title.style.transform = `translateX(${x}px)`;
});


document.getElementById("revealBtn").addEventListener("click", () => {
  const section = document.getElementById("revealSection");

  section.classList.add("active");
  section.scrollIntoView({ behavior: "smooth" });
});
