/*------------------------Lien actif (menu desktop + mobile)---------------------*/
(function highlightActiveNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".desktop-nav a, .nav a").forEach(link => {
    const href = (link.getAttribute("href") || "").replace("./", "");
    if (href === current) {
      link.classList.add("is-active");
    }
  });
})();

/*------------------------Navigation---------------------------------------------*/
const hamburgerButton = document.querySelector(".nav-toggler");
const navigation = document.querySelector(".nav");
hamburgerButton.addEventListener("click", toggleNav);

function toggleNav() {
  hamburgerButton.classList.toggle("active");
  navigation.classList.toggle("active");
}

document.addEventListener("click", function (e) {
  const isOpen = navigation.classList.contains("active");
  const clickedInsideNav = navigation.closest("aside").contains(e.target);
  const clickedHamburger = hamburgerButton.contains(e.target);

  if (isOpen && !clickedInsideNav && !clickedHamburger) {
    hamburgerButton.classList.remove("active");
    navigation.classList.remove("active");
  }
});

/*------------------Darkmode---------------------------------------------*/
const darkModeButton = document.querySelectorAll(".darkmode");
const sunIcon = document.querySelectorAll(".sun");
const moonIcon = document.querySelectorAll(".moon");

function applyDarkMode(isDark) {
    if (isDark) {
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    } else {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
    }
    sunIcon.forEach(icon => {
        icon.style.display = isDark ? "block" : "none";
    });
    moonIcon.forEach(icon => {
        icon.style.display = isDark ? "none" : "block";
    });
}

// Appliquer la préférence sauvegardée au chargement de la page
const savedDarkMode = localStorage.getItem("darkMode") === "true";
applyDarkMode(savedDarkMode);

darkModeButton.forEach(button => {
    button.addEventListener("click", toggleDarkMode);
});

function toggleDarkMode() {
    const isDark = !document.body.classList.contains("dark");
    applyDarkMode(isDark);
    localStorage.setItem("darkMode", isDark);
}

/*------------------------Pop bubble-------------------------------*/
// Clic sur une bulle : elle éclate, puis réapparaît quelques secondes plus tard.
document.querySelectorAll(".bubble").forEach(b => {
  b.addEventListener("click", () => {
    if (b.classList.contains("pop") || b.classList.contains("gone")) return;
    b.classList.add("pop");
    setTimeout(() => {
      b.classList.replace("pop", "gone");
      const delai = 3000 + Math.random() * 2000; // entre 3 et 5 secondes
      setTimeout(() => b.classList.remove("gone"), delai);
    }, 300);
  });
});

/*------------------------Scroll to top-------------------------------*/
const scrollToTopButton = document.querySelector(".scroll-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});
scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/*-------------------------form---------------------------------*/
const contactform = document.querySelector(".form");
const form = document.getElementById('inscriptionForm');

// Tout ce bloc ne concerne que la page contact.html.
// On le protège avec "if (form)" pour ne pas planter le script
// (et bloquer le reste, comme le filtre des réalisations) sur les
// pages qui n'ont pas de formulaire de contact.
if (form) {
    const prenom = document.getElementById('prenom');
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const telephone = document.getElementById('telephone');
    const messages = document.getElementById('messages');

    const errorPrenom = document.getElementById('error-prenom');
    const errorNom = document.getElementById('error-nom');
    const errorEmail = document.getElementById('error-email');
    const errorTelephone = document.getElementById('error-telephone');
    const errorMessage = document.getElementById('error-message');

    //================================
    // EXPRESSIONS RÉGULIÈRES
    //================================
    const regexNom = /^[a-zA-ZÀ-ÿ\s\-']{2,}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelephone = /^0[1-9](\d{8})$/;

    //================================
    // FONCTIONS UTILITAIRES
    //================================
    function afficherErreur(input, errorElement, message) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorElement.textContent = message;
    }

    function afficherSucces(input, errorElement) {
        input.classList.add('valid');
        input.classList.remove('invalid');
        errorElement.textContent = '';
    }

    //================================
    // FONCTIONS DE VALIDATION
    //================================
    function validerPrenom() {
        const valeur = prenom.value.trim();
        if (valeur === '') {
            afficherErreur(prenom, errorPrenom, '⚠️ Le prénom est obligatoire.');
            return false;
        }
        if (valeur.length < 2) {
            afficherErreur(prenom, errorPrenom, '⚠️ Le prénom doit contenir au moins 2 caractères.');
            return false;
        }
        if (!regexNom.test(valeur)) {
            afficherErreur(prenom, errorPrenom, '⚠️ Le prénom contient des caractères invalides.');
            return false;
        }
        afficherSucces(prenom, errorPrenom);
        return true;
    }

    function validerNom() {
        const valeur = nom.value.trim();
        if (valeur === '') {
            afficherErreur(nom, errorNom, '⚠️ Le nom est obligatoire.');
            return false;
        }
        if (valeur.length < 2) {
            afficherErreur(nom, errorNom, '⚠️ Le nom doit contenir au moins 2 caractères.');
            return false;
        }
        if (!regexNom.test(valeur)) {
            afficherErreur(nom, errorNom, '⚠️ Le nom contient des caractères invalides.');
            return false;
        }
        afficherSucces(nom, errorNom);
        return true;
    }

    function validerEmail() {
        const valeur = email.value.trim();
        if (valeur === '') {
            afficherErreur(email, errorEmail, '⚠️ L\'email est obligatoire.');
            return false;
        }
        if (!regexEmail.test(valeur)) {
            afficherErreur(email, errorEmail, '⚠️ L\'email n\'est pas valide.');
            return false;
        }
        afficherSucces(email, errorEmail);
        return true;
    }

    function validerTelephone() {
        const valeur = telephone.value.trim();
        if (valeur === '') {
            afficherSucces(telephone, errorTelephone); // facultatif
            return true;
        }
        const telephoneClean = valeur.replace(/[\s\-]/g, '');
        if (!regexTelephone.test(telephoneClean)) {
            afficherErreur(telephone, errorTelephone, '⚠️ Le téléphone doit contenir 10 chiffres (ex: 0612345678).');
            return false;
        }
        afficherSucces(telephone, errorTelephone);
        return true;
    }

    function validerMessage() {
        afficherSucces(messages, errorMessage);
        return true; // champ facultatif
    }

    //================================
    // AFFICHER LE MESSAGE DE SUCCÈS
    //================================
    function showSuccessMessage() {
        const successBox = document.querySelector(".valider");
        contactform.style.display = "none";
        successBox.style.display = "flex";

        setTimeout(function () {
            successBox.style.display = "none";
            contactform.style.display = "block";
            form.reset();
            [prenom, nom, email, telephone, messages].forEach(el => {
                el.classList.remove('valid', 'invalid');
            });
        }, 3000);
    }

    //================================
    // VALIDATION EN TEMPS RÉEL
    //================================
    prenom.addEventListener('blur', validerPrenom);
    nom.addEventListener('blur', validerNom);
    email.addEventListener('blur', validerEmail);
    telephone.addEventListener('blur', validerTelephone);
    messages.addEventListener('blur', validerMessage);

    //================================
    // GESTION DE LA SOUMISSION
    //================================
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const prenomValide = validerPrenom();
        const nomValide = validerNom();
        const emailValide = validerEmail();
        const telephoneValide = validerTelephone();
        const messagesValide = validerMessage();

        const toutValide = prenomValide && nomValide && emailValide && telephoneValide && messagesValide;

        if (toutValide) {
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Envoi en cours…';
            }

            // Envoi vers Web3Forms (https://web3forms.com) : le message arrive par email.
            const donnees = Object.fromEntries(new FormData(form));
            donnees.subject = 'Portfolio — nouveau message de ' + prenom.value.trim() + ' ' + nom.value.trim();
            donnees.name = prenom.value.trim() + ' ' + nom.value.trim();
            donnees.botcheck = form.querySelector('[name="botcheck"]')?.checked || false;

            // Abandon si le serveur ne répond pas au bout de 15 secondes
            const controleur = new AbortController();
            const minuteur = setTimeout(() => controleur.abort(), 15000);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(donnees),
                signal: controleur.signal,
            })
                .then((response) => response.json().catch(() => ({})).then((data) => ({ response, data })))
                .then(({ response, data }) => {
                    if (!response.ok || data.success !== true) {
                        throw new Error(data.message || ('Réponse invalide (' + response.status + ')'));
                    }
                    showSuccessMessage();
                })
                .catch((error) => {
                    console.error("Erreur lors de l'envoi du formulaire :", error);
                    alert("Le message n'a pas pu être envoyé. Vérifiez votre connexion puis réessayez, ou contactez-moi via LinkedIn.");
                })
                .finally(() => {
                    clearTimeout(minuteur);
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = 'Envoyer';
                    }
                });
        } else {
            const premiereErreur = document.querySelector('.invalid');
            if (premiereErreur) {
                premiereErreur.scrollIntoView({ behavior: 'smooth', block: 'center' });
                premiereErreur.focus();
            }
        }
    });

    console.log('Formulaire de validation chargé avec succès !');
}

/*------------------------Filtre des réalisations (Tous / Pro / Perso)-------------------------------*/
const tabBtns = document.querySelectorAll('.tab-btn');
const filterables = document.querySelectorAll('.realisation-body [data-type]');
const projectsHeader = document.querySelector('.projects-header');
const projectsGrid = document.querySelector('.projects-grid');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        filterables.forEach(el => {
            el.classList.toggle('is-hidden', filter !== 'all' && el.dataset.type !== filter);
        });
        // Masquer le titre "Projets" s'il n'y a plus aucune carte visible dans la grille
        if (projectsHeader && projectsGrid) {
            const anyVisible = projectsGrid.querySelector('.project-card:not(.is-hidden)');
            projectsHeader.classList.toggle('is-hidden', !anyVisible);
        }
    });
});
