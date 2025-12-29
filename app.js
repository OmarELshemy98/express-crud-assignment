// app.js
const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes Mounting
app.use('/users', userRoutes);

// معالجة المسارات غير الموجودة (Global 404 Handler)
// التعديل هنا: استخدمنا /(.*)/ بدلاً من '*' عشان يتوافق مع التحديث الجديد
app.all(/(.*)/, (req, res) => {
    res.status(404).json({
        status: 'fail',
        message: `Can't find ${req.originalUrl} on this server!`
    });
});

// تشغيل السيرفر
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
});