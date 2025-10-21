require('dotenv').config();
const { connect } = require('./src/db');
const Recipe = require('./src/models/recipe');

// Sample recipes to seed
const sampleRecipes = [
    {
        title: "Spaghetti Bolognese",
        ingredients: [
            { name: "Spaghetti", quantity: 200, unit: "grams" },
            { name: "Ground Beef", quantity: 300, unit: "grams" },
            { name: "Tomato Sauce", quantity: 150, unit: "ml" }
        ],
        description: "A classic Italian pasta dish with rich meat sauce.",
        category: "Italian",
        preparationTime: 15,
        cookTime: 45
    },
    {
        title: "Chicken Curry",
        ingredients: [
            { name: "Chicken Breast", quantity: 400, unit: "grams" },
            { name: "Curry Powder", quantity: 2, unit: "tbsp" },
            { name: "Coconut Milk", quantity: 200, unit: "ml" }
        ],
        description: "A flavorful and spicy chicken curry.",
        category: "Indian",
        preparationTime: 20,
        cookTime: 40
    }
];

async function seedDatabase() {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/recipesdb';
    try {
        await connect(MONGODB_URI);
        console.log('Seeding database...');
        await Recipe.deleteMany({});
        await Recipe.insertMany(sampleRecipes);
        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }   
}

seedDatabase();