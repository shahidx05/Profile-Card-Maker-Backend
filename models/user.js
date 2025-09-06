const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI);

const userSchema = new mongoose.Schema({
   name: String,
   email: String,
   info: String,
   image: String
});

module.exports = mongoose.model('User', userSchema);