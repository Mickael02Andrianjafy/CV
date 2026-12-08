// Agrandir la photo de profil
function agrandirPhoto() {
    let photo = document.getElementById("photoProfil");
    let fenetre = document.getElementById("fenetrePhoto");
    let grandePhoto = document.getElementById("photoAgrandie");

    grandePhoto.src = photo.src;
    fenetre.style.display = "flex";
}

// Fermer la photo agrandie
function fermerPhoto() {
    let fenetre = document.getElementById("fenetrePhoto");
    fenetre.style.display = "none";
}

// Activer le bouton du mode sombre
document.addEventListener("DOMContentLoaded", function () {
    let bouton = document.getElementById("boutonTheme");

    if (bouton === null) {
        console.error("Le bouton #boutonTheme est introuvable.");
        return;
    }

    bouton.addEventListener("click", function () {
        document.body.classList.toggle("mode-sombre");

        if (document.body.classList.contains("mode-sombre")) {
            bouton.innerHTML = '<i class="fa-solid fa-sun"></i> Mode clair';
        } else {
            bouton.innerHTML = '<i class="fa-solid fa-moon"></i> Mode sombre';
        }
    });
});
/*Bouton download*/
let boutonPDF = document.getElementById("boutonPDF");

boutonPDF.addEventListener("click", function () {

    let lien = document.createElement("a");

    lien.href = "Mon_CV.pdf";
    lien.download = "Mon_CV.pdf";

    lien.click();

});
/*barre de progression*/
document.addEventListener("DOMContentLoaded", function () {

    let progression = document.getElementById("progression");

    function actualiserProgression() {

        let hauteurPage = document.documentElement.scrollHeight;
        let hauteurFenetre = window.innerHeight;
        let positionActuelle = window.scrollY;

        let hauteurDefilable = hauteurPage - hauteurFenetre;

        let pourcentage = (positionActuelle / hauteurDefilable) * 100;

        progression.style.width = pourcentage + "%";
    }

    window.addEventListener("scroll", actualiserProgression);
    window.addEventListener("resize", actualiserProgression);

    actualiserProgression();

});
document.addEventListener("DOMContentLoaded", function () {

    let bouton = document.getElementById("retourHaut");

// Afficher le bouton après avoir défilé
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            bouton.style.display = "block";
        } else {
            bouton.style.display = "none";
        }

    });

    // Remonter en haut de la page
    bouton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


