const express = require('express');
const auth = require('../middleware/auth');
const Task = require('../models/Task');

const router = express.Router();

// Get available filter options
router.get('/options', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId });
    
    const statusOptions = [...new Set(tasks.map(task => task.status))];
    const priorityOptions = [...new Set(tasks.map(task => task.priority))];
    const categoryOptions = [...new Set(tasks.map(task => task.category))];
    
    res.json({
      status: statusOptions,
      priority: priorityOptions,
      category: categoryOptions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;