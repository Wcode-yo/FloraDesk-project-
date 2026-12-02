
const Références = document.querySelector(".stock-references");
const Unités = document.querySelector(".stock-units");
const Value = document.querySelector(".stock-value");
const Stock_critical = document.querySelector(".stock-critical");

function updateKPI() {

    const totalReferences = plants.length;

    const totalUnits = plants.reduce((sum, plant) =>
        sum + parseInt(plant.quantity), 0
    );

    const totalValue = plants.reduce((sum, plant) =>
        sum + (parseFloat(plant.price) * parseInt(plant.quantity)), 0
    );

    const criticalStockCount = plants.filter((plant) =>
        parseInt(plant.quantity) <= 5
    ).length;

    Références.textContent = totalReferences;

    Unités.textContent = totalUnits;

    Value.textContent = totalValue.toFixed(2) + " DH";

    Stock_critical.textContent = criticalStockCount; 

   
}