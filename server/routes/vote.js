const express = require('express');
const router = express.Router();
const { castVote } = require('../controllers/voteController');

// Route to handle casting a vote (to both MongoDB and Ganache)
router.post('/cast', async (req, res) => {
  try {
    const result = await castVote(req.body); // call controller with request data
    res.status(200).json({ message: 'Vote cast successfully!', result });
  } catch (error) {
    console.error('Error casting vote:', error);
    res.status(500).json({ message: 'Failed to cast vote', error: error.message });
  }
});

module.exports = router;
