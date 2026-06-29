// typing.js — rotating role text in the hero
document.addEventListener("DOMContentLoaded", () => {
  if (typeof Typed === "undefined") return;

  new Typed("#typing", {
    strings: [
      "Informatikingenieurin",
      "Pädagogische Begleiterin",
      "Kreative Projektentwicklerin",
      "Geschichtenerzählerin für Kinder",
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1600,
    startDelay: 300,
    loop: true,
    smartBackspace: true,
  });
});
