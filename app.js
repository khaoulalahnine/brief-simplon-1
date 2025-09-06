
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card, .btn");
  cards.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add("fade-in");
    }, i * 150); 
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach((el, i) => {
    setTimeout(() => el.classList.add("fade-in"), i * 150);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach((el, i) => {
    setTimeout(() => el.classList.add("fade-in"), i * 150);
  });

  const form = document.getElementById("leaveForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Votre demande a été soumise avec succès !");
      form.reset();
    });
  }
});
