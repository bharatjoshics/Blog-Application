const mg = require('mongoose');

const userSchema = mg.Schema({
    username: String,
    name: String,
    age: Number,
    email: String,
    password: String,
    profilepic: {
        type: String,
        default: "default.png"
    },
    posts: [{type: mg.Schema.Types.ObjectId, ref: "post"}]
});

module.exports = mg.model('user', userSchema);