// Controleer of we in een submap zitten (zoals over-ons/ of werking/)
const isSubmap = window.location.pathname.includes('/over-ons/') 
              || window.location.pathname.includes('/werking/') 
              || window.location.pathname.includes('/nieuws/');
const p = isSubmap ? '../' : '';

const navHTML = `
<nav>
    <a href="${p}index.html">
        <img src="${p}afbeeldingen/algemeen/Logo-met-onderschrift-wit.png" alt="Logo VLOS" class="logo">
    </a>

    <button class="hamburger" id="hamburger" aria-label="Menu openen/sluiten">
        <span></span>
        <span></span>
        <span></span>
    </button>

    <ul id="nav-links">
        <li><a href="${p}index.html">Home</a></li>

        <li class="dropdown">
            <a href="${p}over-ons/wie-zijn-wij.html">Over ons</a>
            <div class="dropdown-inhoud">
                <a href="${p}over-ons/wie-zijn-wij.html">Wie zijn wij</a>
                <a href="${p}over-ons/visie-missie.html">Visie & missie</a>
                <a href="${p}over-ons/ons-verhaal.html">Ons verhaal</a>
                <a href="${p}over-ons/samenwerking.html">In samenwerking met</a>
            </div>
        </li>

        <li class="dropdown">
            <a href="${p}werking/hulpverlening.html">Werking</a>
            <div class="dropdown-inhoud">
                <a href="${p}werking/hulpverlening.html">Hulpverlening</a>
                <a href="${p}werking/maatschappij.html">Maatschappij</a>
                <a href="${p}werking/rondleidingen.html">Rondleidingen</a>
            </div>
        </li>

        <li><a href="${p}ik-zoek-hulp.html">Ik zoek hulp</a></li>
        <li><a href="${p}nieuws/nieuws.html">Nieuws</a></li>
        <li><a href="${p}wat-kan-jij-doen.html">Steun</a></li>
        <li><a href="${p}contact.html">Contact</a></li>
    </ul>
</nav>`;

const footerHTML = `
<footer>
    <p>&copy; 2026 VLOS - Vluchtelingen Ondersteuning Sint-Niklaas</p>
    <p><a href="${p}contact.html">Contact</a> | <a href="${p}privacy.html">Privacybeleid</a></p>
</footer>`;

// Zet de nav bovenaan en de footer onderaan in de <body>
document.body.insertAdjacentHTML('afterbegin', navHTML);
document.body.insertAdjacentHTML('beforeend', footerHTML);