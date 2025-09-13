// Tree data for Bangladeshi tree species
const treeSpecies = [
    {
        id: 1,
        name: "Mango Tree (আম গাছ)",
        seedlingStage: {
            duration: "3-5 years",
            absorption: 5 // kg CO2 per year
        },
        growingStage: {
            duration: "5-10 years",
            absorption: 20 // kg CO2 per year
        },
        adultStage: {
            duration: "10-40 years",
            absorption: 45 // kg CO2 per year
        },
        totalAbsorption: 1200, // kg CO2 over lifespan
        plantType: "Deciduous",
        maintenance: "Moderate - requires seasonal pruning and care",
        lifespan: "40-60 years",
        suitableConditions: "Outdoor",
        plantingLocations: "Throughout Bangladesh, especially in rural areas",
        plantingSeason: "June-July (rainy season)"
    },
    {
        id: 2,
        name: "Jackfruit Tree (কাঠাল গাছ)",
        seedlingStage: {
            duration: "4-6 years",
            absorption: 6
        },
        growingStage: {
            duration: "6-12 years",
            absorption: 25
        },
        adultStage: {
            duration: "12-50 years",
            absorption: 60
        },
        totalAbsorption: 2000,
        plantType: "Evergreen",
        maintenance: "Low - drought resistant once established",
        lifespan: "60-80 years",
        suitableConditions: "Outdoor",
        plantingLocations: "All regions of Bangladesh",
        plantingSeason: "June-August"
    },
    {
        id: 3,
        name: "Neem Tree (নিম গাছ)",
        seedlingStage: {
            duration: "2-4 years",
            absorption: 8
        },
        growingStage: {
            duration: "4-8 years",
            absorption: 30
        },
        adultStage: {
            duration: "8-30 years",
            absorption: 50
        },
        totalAbsorption: 1000,
        plantType: "Evergreen",
        maintenance: "Very low - highly resilient",
        lifespan: "150-200 years",
        suitableConditions: "Outdoor",
        plantingLocations: "Throughout Bangladesh, especially in dry areas",
        plantingSeason: "April-June"
    },
    {
        id: 4,
        name: "Bamboo (বাঁশ)",
        seedlingStage: {
            duration: "1-2 years",
            absorption: 10
        },
        growingStage: {
            duration: "2-5 years",
            absorption: 35
        },
        adultStage: {
            duration: "5-10 years",
            absorption: 25
        },
        totalAbsorption: 300,
        plantType: "Grass",
        maintenance: "Low - grows rapidly",
        lifespan: "7-10 years (per culm)",
        suitableConditions: "Outdoor",
        plantingLocations: "Throughout Bangladesh, especially in hilly areas",
        plantingSeason: "May-July"
    },
    {
        id: 5,
        name: "Coconut Tree (নারকেল গাছ)",
        seedlingStage: {
            duration: "5-7 years",
            absorption: 4
        },
        growingStage: {
            duration: "7-15 years",
            absorption: 15
        },
        adultStage: {
            duration: "15-60 years",
            absorption: 35
        },
        totalAbsorption: 1500,
        plantType: "Palm",
        maintenance: "Moderate - requires proper drainage",
        lifespan: "60-80 years",
        suitableConditions: "Outdoor, coastal areas",
        plantingLocations: "Coastal regions of Bangladesh",
        plantingSeason: "May-July"
    },
    {
        id: 6,
        name: "Teak Tree (সেগুন গাছ)",
        seedlingStage: {
            duration: "3-5 years",
            absorption: 6
        },
        growingStage: {
            duration: "5-15 years",
            absorption: 40
        },
        adultStage: {
            duration: "15-80 years",
            absorption: 70
        },
        totalAbsorption: 3500,
        plantType: "Deciduous",
        maintenance: "Low - once established",
        lifespan: "80-100 years",
        suitableConditions: "Outdoor",
        plantingLocations: "Hilly areas of Chittagong and Sylhet",
        plantingSeason: "June-August"
    }
];