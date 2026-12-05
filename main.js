

const plantsList = document.querySelector(".plants-list");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");

const addBtn = document.querySelector(".add-plant-btn");
const modal = document.querySelector(".plant-modal");
const form = document.querySelector(".plant-form");
const cancelBtn = document.querySelector(".cancel-form-btn");


let plants = [];
let editId = null;


// Charger JSON
async function loadPlants() {
    try {
        const response = await fetch("./plants.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }

        const data = await response.json();

        plants = data.plants;

        displayPlants(plants);
        updateKPI();
        
    } catch (error) {
        console.log(error);
        plantsList.textContent = "Erreur de chargement";
    }
}





// Afficher les plantes
function displayPlants(list) {

    plantsList.innerHTML = "";

    list.forEach((plant) => {

        let badge = "";

        if (plant.quantity <= 5) {
            badge = `<span class="badge bg-danger">Stock critique</span>`;
        } else {
            badge = `<span class="badge bg-success">En stock</span>`;
        }

        plantsList.innerHTML += `
            <div class="col-12 col-md-6 col-lg-3">

                <div class="card h-100 shadow-sm">

                    <div class="ratio ratio-4x3">
                        <img src="${(plant.image)}"
                             class="card-img-top object-fit-cover"
                             alt="${(plant.name)}"
                             loading="lazy">
                    </div>

                    <div class="card-body">

                        <h5>${(plant.name)}</h5>

                        <p class="text-secondary">
                            ${(plant.scientificName)}
                        </p>

                        <p>Catégorie : ${(plant.category)}</p>
                        <p>Exposition : ${(plant.exposition)}</p>
                        <p>Arrosage : ${(plant.watering)}</p>
                        <p>Quantité : ${plant.quantity}</p>

                        ${badge}

                        <h5 class="fw-bold mt-2">
                            ${plant.price} DH
                        </h5>

                    </div>

                    <div class="card-footer bg-white d-flex gap-2">

                        <button class="edit-btn btn btn-outline-dark"
                                data-id="${(plant.id)}">
                            Modifier
                        </button>

                        <button class="delete-btn btn btn-outline-danger"
                                data-id="${(plant.id)}">
                            Supprimer
                        </button>

                    </div>

                </div>

            </div>
        `;
        
    });

    // Aucun résultat
    const emptyMessage = document.querySelector(".empty-message");

    emptyMessage.classList.toggle("d-none", list.length !== 0);


    // Boutons Supprimer
    const deleteBtns = document.querySelectorAll(".delete-btn");

    deleteBtns.forEach((btn) => {

        btn.addEventListener("click", () => {

            const id = btn.dataset.id;

            Swal.fire({
                title: "Êtes-vous sûr ?",
                text: "Vous allez supprimer cette plante !",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#212529",
                cancelButtonColor: "#d33",
                confirmButtonText: "Supprimer",
                cancelButtonText: "Annuler"

            }).then((result) => {

                if (result.isConfirmed) {

                    const index = plants.findIndex((plant) =>
                        String(plant.id) === id
                    );

                    if (index !== -1) {

                        plants.splice(index, 1);

                        searchplantname(search.value);
                        updateKPI();

                        Swal.fire({
                            title: "Supprimée !",
                            icon: "success"
                        });
                    }
                }
            });
        });
    });


    // Boutons Modifier
    const ModifyBtn = document.querySelectorAll(".edit-btn");

    ModifyBtn.forEach((btn) => {

        btn.addEventListener("click", () => {

            const id = btn.dataset.id;

            const plant = plants.find((plant) =>
                String(plant.id) === id
            );

            if (plant) {

                editId = id;

                document.querySelector("#name").value = plant.name;
                document.querySelector("#scientific").value = plant.scientificName;
                document.querySelector("#plant-category").value = plant.category;
                document.querySelector("#exposure").value = plant.exposition;
                document.querySelector("#watering").value = plant.watering;
                document.querySelector("#quantity").value = plant.quantity;
                document.querySelector("#price").value = plant.price;
                document.querySelector("#image").value = plant.image || "";

                document.querySelector(".form-title").textContent =
                    "Modifier une plante";

                clearErrors();

                modal.showModal();
            }
        });
    });
}


// Recherche et filtrage
function searchplantname(text) {

    text = text.toLowerCase().trim();

    const filtreplant = plants.filter((element) =>

        (element.name.toLowerCase().includes(text) ||
        (element.scientificName || "").toLowerCase().includes(text))

        &&

        (category.value === "all" ||
        element.category === category.value)
    );

    sortPlants(filtreplant);

    displayPlants(filtreplant);
}


// Event recherche
search.addEventListener("input", (e) => {
    searchplantname(e.target.value);
});


// Event catégorie
category.addEventListener("change", () => {
    searchplantname(search.value);
});





function sortPlants(list) {
const sort = document.querySelector("#sort");

    // Prix croissant
    if (sort.value === "price-asc") {
        list.sort((a, b) => a.price - b.price);
    }

    // Prix décroissant
    if (sort.value === "price-desc") {
        list.sort((a, b) => b.price - a.price);
    }

    // Quantité croissante
    if (sort.value === "quantity-asc") {
        list.sort((a, b) => a.quantity - b.quantity);
    }

    // Quantité décroissante
    if (sort.value === "quantity-desc") {
        list.sort((a, b) => b.quantity - a.quantity);
    }

    // Nom A-Z
    if (sort.value === "name-asc") {
        list.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Nom Z-A
    if (sort.value === "name-desc") {
        list.sort((a, b) => b.name.localeCompare(a.name));
    }

  
}
sort.addEventListener("change", () => {
    searchplantname(search.value);
});



// Vider les messages d'erreur
function clearErrors() {

    const errors = form.querySelectorAll("small.text-danger");

    errors.forEach((error) => {
        error.textContent = "";
        error.classList.add("d-none");
    });
}


// Ouvrir le modal Ajouter
addBtn.addEventListener("click", () => {

    editId = null;

    form.reset();

    clearErrors();

    document.querySelector(".form-title").textContent =
        "Ajouter une plante";

    modal.showModal();
});


// Fermer le modal
cancelBtn.addEventListener("click", () => {

    modal.close();
});


// Lire les valeurs du formulaire
function readForm() {

    const plant = {

       

        name: document.querySelector("#name").value.trim(),

        scientificName: document.querySelector("#scientific").value.trim(),

        category: document.querySelector("#plant-category").value,

        exposition: document.querySelector("#exposure").value,

        watering: document.querySelector("#watering").value,

        quantity: Number(document.querySelector("#quantity").value),

        price: Number(document.querySelector("#price").value),

        image: document.querySelector("#image").value.trim()
    };

    return plant;
    
}






// Ajouter ou Modifier
form.addEventListener("submit", (e) => {

    e.preventDefault();

    form.querySelectorAll("small.text-danger").forEach((error) => {
        error.classList.remove("d-none");
    });
    if (!validateForm()) {
        return;
    }

    const plant = readForm();

    let message = "";

    if (editId === null) {

        // Ajouter
        plants.push(plant);

        message = "Plante ajoutée !";

    } else {

        // Modifier
        const index = plants.findIndex((element) =>
            String(element.id) === editId
        );

        if (index === -1) {
            return;
        }

        plants[index] = plant;

        message = "Plante modifiée !";
    }

    searchplantname(search.value);
    
    updateKPI();

    form.reset();

    modal.close();

    editId = null;

    Swal.fire({
        title: message,
        icon: "success"
    });
});



// Lancer l'application
loadPlants();

