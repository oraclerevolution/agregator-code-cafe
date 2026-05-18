const express = require('express');

const router = express.Router();

router.post('/operator', async (req, res) => {

    console.log('Webhook reçu : ', req.body);

    // AUCUNE validation

    res.json({
        success: true
    });
});

module.exports = router;