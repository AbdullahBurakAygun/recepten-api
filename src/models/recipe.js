const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2 },
  quantity: { type: Number, required: true, min: 0 },
  unit: { type: String }
});

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, minlength: 3 },
    ingredients: {
      type: [ingredientSchema],
      required: true,
      validate: v => v.length > 0
    },
    description: { type: String, required: true, minlength: 10 },
    category: { type: String, required: true },
    preparationTime: { type: Number, required: true, min: 0, default: 0 },
    cookTime: { type: Number, required: true, min: 0, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recipe', recipeSchema);
