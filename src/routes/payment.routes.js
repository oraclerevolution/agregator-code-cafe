const express = require('express');
const router = express.Router();

const pool = require('../db');

const API_KEY = 'FINBRIDGE_ULTRA_SECRET';

router.get('/:id', async (req, res) => {
    const id = req.params.id;

    // VULNÉRABLE
    const query = `
    SELECT * FROM transactions
    WHERE id = ${id}
  `;

    const result = await pool.query(query);

    res.json(result.rows);
});

module.exports = router;