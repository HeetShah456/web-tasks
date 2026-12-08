const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

const filterBtns = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("on"); });
    btn.classList.add("on");

    const type = btn.dataset.filter;

    cards.forEach(function (card) {
      if (type === "all" || card.dataset.type === type) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.msg.value.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    note.className = "note";

    if (name === "" || email === "" || msg === "") {
      note.textContent = "Please fill in every field.";
      note.classList.add("bad");
      return;
    }

    if (!okEmail) {
      note.textContent = "That email doesn't look right.";
      note.classList.add("bad");
      return;
    }

    note.textContent = "Thanks " + name + ", message received!";
    note.classList.add("ok");
    form.reset();
  });
}