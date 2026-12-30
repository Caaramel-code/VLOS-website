// Hulpverlening.html lees meer knoppen
const leesMeerKnoppen = document.querySelectorAll(".lees-meer-knop");

leesMeerKnoppen.forEach(function(knop) {

    knop.addEventListener("click", function() {

        const kaart = knop.closest(".werking-kaart");
        kaart.classList.toggle("uitgeklapt");

        if (kaart.classList.contains("uitgeklapt")) {
            knop.textContent = "Lees minder ▲";
        } else {
            knop.textContent = "Lees meer ▼";
        }

    });

});


// Hamburgermenu Mobiel
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Dropdowns op mobiel via klik i.p.v. hover laten werken
document.querySelectorAll('.dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault(); // voorkomt meteen doorklikken naar de link
            link.parentElement.classList.toggle('open');
        }
    });
});


// Vragenlijst.html script
const alleStappen = document.querySelectorAll(".vraag-stap");
const alleKnoppen = document.querySelectorAll(".knop[data-ga-naar]");

alleKnoppen.forEach(function(knop) {

    knop.addEventListener("click", function() {

        const doel = knop.getAttribute("data-ga-naar");

        alleStappen.forEach(function(stap) {
            stap.style.display = "none";
        });

        document.getElementById(doel).style.display = "block";

        document.getElementById(doel).scrollIntoView({ behavior: "smooth", block: "start" });
    });
});