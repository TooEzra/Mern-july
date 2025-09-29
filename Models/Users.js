const { mongoose } = require("../db");
const { Schema } = mongoose;

const userSchema = new Schema({
    name: String,
    email: {type: String, required: true, unique: true },
    role: {type: String, default: "user"}
}, {timestamps: true});

const Users = mongoose.model('Users', userSchema);

module.exports = { Users };