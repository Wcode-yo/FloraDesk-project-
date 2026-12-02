
const plantsList = document.querySelector(".plants-list");
const search = document.querySelector("#search");

let plants = [];


async function loadPlants() {

    try {
        const response = await fetch("./plants.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }

        const data = await response.json();
console.log(data)
        plants = data.plants;
         updateKPI()
        displayPlants(plants);

    } catch (error) {
        console.log(error);
        plantsList.textContent = "Erreur de chargement";
    }
}


// Afficher les plantes
function displayPlants(list) {

    plantsList.innerHTML = "";

    list.forEach(function(plant) {

        let badge = "";

        if (plant.quantity <= 5) {
            badge = `<span class="badge bg-danger">Stock critique</span>`;
        }

        plantsList.innerHTML += `

            <div class="col-12 col-md-6 col-lg-3">

                <div class="card h-100 shadow-sm">

                    <div class="ratio ratio-4x3">

                        <img src="${plant.image}"
                             class="card-img-top object-fit-cover"
                             alt="${plant.name}"
                             loading="lazy">

                    </div>

                    <div class="card-body">

                        <h5>${plant.name}</h5>

                        <p class="text-secondary">
                            ${plant.scientificName}
                        </p>

                        <p>Catégorie : ${plant.category}</p>

                        <p>Exposition : ${plant.exposition}</p>

                        <p>Arrosage : ${plant.watering}</p>

                        <p>Quantité : ${plant.quantity}</p>

                        ${badge}

                        <h5 class="fw-bold mt-2">
                            ${plant.price} DH
                        </h5>

                    </div>

                    <div class="card-footer bg-white d-flex gap-2">

                        <button class="edit-btn btn btn-outline-dark"
                                data-id="${plant.id}">
                            Modifier
                        </button>

                        <button class="delete-btn btn btn-outline-danger"
                                data-id="${plant.id}">
                            Supprimer
                        </button>

                    </div>

                </div>

            </div>
        `;

    });


    // Supprimer une plante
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
                        plant.id === id
                    );

                    if (index !== -1) {

                        plants.splice(index, 1);

                        searchplantname(search.value);

                        Swal.fire({
                            title: "Supprimée !",
                            text: "La plante a été supprimée.",
                            icon: "success"
                        });

                    }
                }
            });

        });

    });

}  


// Recherche par nom
function searchplantname(text) {

    text = text.toLowerCase().trim();

    const filtreplant = plants.filter((element) =>

        element.name.toLowerCase().includes(text) ||
        (element.scientificName || "").toLowerCase().includes(text)

    );

    displayPlants(filtreplant);
}


search.addEventListener("input", (e) => {

    searchplantname(e.target.value);

});


// Lancer la fonction
loadPlants();