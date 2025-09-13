// DOM Elements
const treeSelect = document.getElementById('tree-select');
const treeInfo = document.getElementById('tree-info');
const resultsSection = document.getElementById('results-section');
const treeCount = document.getElementById('tree-count');
const treeType = document.getElementById('tree-type');
const seedlingAbsorption = document.getElementById('seedling-absorption');
const growingAbsorption = document.getElementById('growing-absorption');
const adultAbsorption = document.getElementById('adult-absorption');
const totalAbsorption = document.getElementById('total-absorption');

// Constants for calculation
const AVG_ANNUAL_FOOTPRINT = 0.73; // tons CO2 per year (Bangladesh average)
const AVG_LIFESPAN = 73; // years (Bangladesh average)
const LIFETIME_FOOTPRINT = AVG_ANNUAL_FOOTPRINT * AVG_LIFESPAN; // tons CO2

// Populate tree selection dropdown
function populateTreeSelect() {
    treeSpecies.forEach(tree => {
        const option = document.createElement('option');
        option.value = tree.id;
        option.textContent = tree.name;
        treeSelect.appendChild(option);
    });
}

// Display tree information
function showTreeInfo(treeId) {
    const tree = treeSpecies.find(t => t.id === parseInt(treeId));
    
    if (!tree) {
        treeInfo.classList.add('hidden');
        resultsSection.classList.add('hidden');
        return;
    }
    
    // Display tree details
    treeInfo.innerHTML = `
        <h3>${tree.name} Details</h3>
        <div class="tree-details">
            <div class="detail-item">
                <strong>Plant Type:</strong> ${tree.plantType}
            </div>
            <div class="detail-item">
                <strong>Maintenance:</strong> ${tree.maintenance}
            </div>
            <div class="detail-item">
                <strong>Lifespan:</strong> ${tree.lifespan}
            </div>
            <div class="detail-item">
                <strong>Suitable Conditions:</strong> ${tree.suitableConditions}
            </div>
            <div class="detail-item">
                <strong>Ideal Locations:</strong> ${tree.plantingLocations}
            </div>
            <div class="detail-item">
                <strong>Planting Season:</strong> ${tree.plantingSeason}
            </div>
        </div>
    `;
    
    treeInfo.classList.remove('hidden');
    
    // Calculate and display results
    calculateTreesNeeded(tree);
}

// Calculate number of trees needed
function calculateTreesNeeded(tree) {
    // Convert lifetime footprint to kg (1 ton = 1000 kg)
    const lifetimeFootprintKg = LIFETIME_FOOTPRINT * 1000;
    
    // Calculate trees needed
    const treesNeeded = Math.ceil(lifetimeFootprintKg / tree.totalAbsorption);
    
    // Update UI
    treeCount.textContent = treesNeeded.toLocaleString();
    treeType.textContent = tree.name;
    
    seedlingAbsorption.textContent = `${tree.seedlingStage.absorption} kg CO₂ per year`;
    growingAbsorption.textContent = `${tree.growingStage.absorption} kg CO₂ per year`;
    adultAbsorption.textContent = `${tree.adultStage.absorption} kg CO₂ per year`;
    totalAbsorption.textContent = `${tree.totalAbsorption} kg CO₂ total`;
    
    // Show results section
    resultsSection.classList.remove('hidden');
    
    // Smooth scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    populateTreeSelect();
    
    treeSelect.addEventListener('change', function() {
        if (this.value) {
            showTreeInfo(this.value);
        } else {
            treeInfo.classList.add('hidden');
            resultsSection.classList.add('hidden');
        }
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Update active class
            document.querySelectorAll('.nav-link').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
});