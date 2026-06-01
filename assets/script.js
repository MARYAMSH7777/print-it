const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
];




// Variable qui indique la slide actuellement affichée
// 0 correspond à la première slide du tableau
let currentSlide = 0;


const bannerImg = document.querySelector(".banner-img");

const bannerText = document.querySelector("#banner p");


const arrowLeft = document.querySelector(".arrow_left");


const arrowRight = document.querySelector(".arrow_right");

// On récupère le conteneur qui va contenir les bullet points
const dotsContainer = document.querySelector(".dots");

// Boucle qui crée automatiquement un bullet point pour chaque slide
for (let i = 0; i < slides.length; i++) {
	// On crée un élément div pour représenter un point
	const dot = document.createElement("div");

	// On ajoute la classe CSS dot
	dot.classList.add("dot");

	// Si le point correspond à la slide actuelle, on le rend actif
	if (i === currentSlide) {
		dot.classList.add("dot_selected");
	}

	// On ajoute le point dans le conteneur des dots
	dotsContainer.appendChild(dot);
}

// On récupère tous les bullet points créés
const dots = document.querySelectorAll(".dot");

// Fonction qui met à jour l'image, le texte et le bullet point actif
function updateSlide() {
	// On change l'image affichée selon la slide actuelle
	bannerImg.src = "./assets/images/slideshow/" + slides[currentSlide].image;

	// On change le texte affiché selon la slide actuelle
	bannerText.innerHTML = slides[currentSlide].tagLine;

	// On enlève la classe active de tous les bullet points
	for (let i = 0; i < dots.length; i++) {
		dots[i].classList.remove("dot_selected");
	}

	// On ajoute la classe active au bullet point correspondant à la slide actuelle
	dots[currentSlide].classList.add("dot_selected");
}

// Event listener sur la flèche droite
arrowRight.addEventListener("click", function () {
	// Message de test pour vérifier le clic sur la flèche droite
	console.log("Clic sur la flèche droite");

	// On passe à la slide suivante
	currentSlide++;

	// Si on dépasse la dernière slide, on revient à la première
	if (currentSlide >= slides.length) {
		currentSlide = 0;
	}

	
	updateSlide();
});

// Event listener sur la flèche gauche
arrowLeft.addEventListener("click", function () {
	// Message de test pour vérifier le clic sur la flèche gauche
	console.log("Clic sur la flèche gauche");

	// On revient à la slide précédente
	currentSlide--;

	// Si on est avant la première slide, on va à la dernière
	if (currentSlide < 0) {
		currentSlide = slides.length - 1;
	}

	
	updateSlide();
});