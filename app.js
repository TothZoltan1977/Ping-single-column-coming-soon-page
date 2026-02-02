const form = document.getElementById("emailForm");
const input = document.getElementById("search");
const errorMsg = document.getElementById("error-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // ne küldje el a formot, amíg nincs érvényes email

  const email = input.value.trim();

  // egyszerű email regex ellenőrzés
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    // ha nem jó az email
    errorMsg.style.display = "block";
  } else {
    // ha jó az email, eltünteti az üzenetet és lehet folytatni
    errorMsg.style.display = "none";
    alert("Email submitted: " + email);
    // form.submit(); // ha ténylegesen szeretnéd elküldeni
  }
});
