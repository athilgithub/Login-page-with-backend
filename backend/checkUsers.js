const mongoose = require('mongoose');
const User = require('./Models/User');

mongoose.connect('mongodb://localhost:27017/LoginDB')
.then(async () => {
    console.log('Connected to MongoDB');
    const users = await User.find({});
    console.log('Users in DB:', users);
    mongoose.connection.close();
}).catch((err) => {
    console.error('Error connecting to MongoDB', err);
});
