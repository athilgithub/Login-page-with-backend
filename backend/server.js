const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRouter = require('./Router/auth');


const app=express();

app.use(express.json());
app.use(cors());
app.use('/auth', authRouter);

mongoose.connect('mongodb://localhost:27017/LoginDB')
.then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

app.listen(1800, () => {
    console.log('http://localhost:1800' );
});

