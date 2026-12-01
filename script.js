// Liste de tes deux photos (assure-toi qu'elles ont exactement ces noms dans le dossier)
const photos = ["images/WhatsApp Image 2026-12-01 at 17.30.54.jpeg", "images/WhatsApp Image 2026-12-01 at 17.12.51.jpeg"];
let currentIndex = 0;

const profileImage = document.getElementById("profileImage");

// Passer à l'image suivante
function nextImage() {
    currentIndex = (currentIndex + 1) % photos.length;
    profileImage.src = photos[currentIndex];
}

// Revenir à l'image précédente
function prevImage() {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    profileImage.src = photos[currentIndex];
}

// Permet aussi de changer d'image en cliquant directement sur la photo
profileImage.addEventListener("click", nextImage);