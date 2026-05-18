const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const SECRET = '123456';

router.post('/login', (req, res) => {

    const token = jwt.sign(
        {
            merchantId: 1,
            role: 'merchant'
        },
        SECRET
    );

    res.json({ token });
});

module.exports = router;