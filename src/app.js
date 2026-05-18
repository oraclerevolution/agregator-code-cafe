require('dotenv').config();

const express = require('express');

const paymentRoutes = require('./routes/payment.routes');
const authRoutes = require('./routes/auth.routes');
const webhookRoutes = require('./routes/webhook.routes');

const app = express();

app.use(express.json());

app.use('/payments', paymentRoutes);
app.use('/auth', authRoutes);
app.use('/webhooks', webhookRoutes);

app.listen(3010, () => {
    console.log('FinBridge API running on port 3010');
});