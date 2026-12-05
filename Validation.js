// Validation Regex
function validateForm() {

    const name = document.querySelector("#name").value.trim();

    const category = document.querySelector("#plant-category").value;

    const exposure = document.querySelector("#exposure").value;

    const watering = document.querySelector("#watering").value;

    const quantity = document.querySelector("#quantity").value.trim();

    const price = document.querySelector("#price").value.trim();

    const image = document.querySelector("#image").value.trim();


    // Regex
    const nameRegex = /^[\p{L}][\p{L} '’-]{0,48}\p{L}$/u;

    const quantityRegex = /^[0-9]+$/;

    const priceRegex = /^[0-9]+(\.[0-9]{1,2})?$/;

    const imageRegex = /^https?:\/\/[^/\s?#]+(?:[/?#]\S*)?$/i;


    let valid = true;


    // Vider les anciens messages
    document.querySelector(".name-error").textContent = "";

    document.querySelector(".category-error").textContent = "";

    document.querySelector(".exposure-error").textContent = "";

    document.querySelector(".watering-error").textContent = "";

    document.querySelector(".quantity-error").textContent = "";

    document.querySelector(".price-error").textContent = "";

    document.querySelector(".image-error").textContent = "";


    // Validation du nom
    if (!nameRegex.test(name)) {

        document.querySelector(".name-error").textContent =
            "Nom obligatoire : 2 à 50 lettres (espaces, apostrophes et tirets acceptés).";

        valid = false;
    }


    // Validation de la catégorie
    if (category === "") {

        document.querySelector(".category-error").textContent =
            "Choisissez une catégorie.";

        valid = false;
    }


    // Validation de l'exposition
    if (exposure === "") {

        document.querySelector(".exposure-error").textContent =
            "Choisissez une exposition.";

        valid = false;
    }


    // Validation de l'arrosage
    if (watering === "") {

        document.querySelector(".watering-error").textContent =
            "Choisissez un type d'arrosage.";

        valid = false;
    }


    // Validation de la quantité
    if (!quantityRegex.test(quantity) ||
        !Number.isSafeInteger(Number(quantity))) {

        document.querySelector(".quantity-error").textContent =
            "Quantité obligatoire : un nombre entier positif ou nul (ex. 1).";

        valid = false;
    }


    // Validation du prix
    if (!priceRegex.test(price) ||
        Number(price) <= 0 ||
        !Number.isFinite(Number(price))) {

        document.querySelector(".price-error").textContent =
            "Prix obligatoire : un nombre positif, 2 décimales au plus (ex. 15 ou 15.50).";

        valid = false;
    }


    // Validation de l'image (optionnelle)
    if (image !== "" && !imageRegex.test(image)) {

        document.querySelector(".image-error").textContent =
            "URL invalide : elle doit commencer par http:// ou https://.";

        valid = false;
    }


    return valid;

}