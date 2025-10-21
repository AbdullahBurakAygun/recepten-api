const express = require('express');
const mongoose = require('mongoose');
const Recipe = require('../models/recipe'); 
const router = express.Router();

// Helpers
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create a new recipe
router.post('/', async (req, res, next) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    return res.status(201).json(recipe);
  } catch (error) {
   
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', details: error.errors });
    }
    return next ? next(error) : res.status(500).json({ message: 'Internal server error' });
  }
});

// Get all recipes (with search/category/pagination/sort)
router.get('/', async (req, res, next) => {
  try {
    const {
      search = '',
      category,
      page = 1,
      limit = 10,
      sort = 'createdAt',
      order = 'asc'
    } = req.query;

    const q = {};
    if (search) q.title = { $regex: search, $options: 'i' };
    if (category) q.category = category;

    const skip = (Number(page) - 1) * Number(limit);
    const orderNum = order === 'desc' ? -1 : 1;

    const [items, total] = await Promise.all([
      Recipe.find(q).sort({ [sort]: orderNum }).skip(skip).limit(Number(limit)),
      Recipe.countDocuments(q)
    ]);

    return res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    return next ? next(error) : res.status(500).json({ message: 'Internal server error' });
  }
});

// Get a recipe by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid id' });

    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: 'Not found' });

    return res.json(recipe);
  } catch (error) {
    return next ? next(error) : res.status(500).json({ message: 'Internal server error' });
  }
});

// Update a recipe by ID
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid id' });

    const recipe = await Recipe.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!recipe) return res.status(404).json({ message: 'Not found' });
    return res.json(recipe);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', details: error.errors });
    }
    return next ? next(error) : res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete a recipe by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ message: 'Invalid id' });

    const deleted = await Recipe.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });

  
    return res.json({ deleted: true });
  } catch (error) {
    return next ? next(error) : res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
