const mg = require('mongoose');

const postSchema = mg.Schema({
    user: {type: mg.Schema.Types.ObjectId, ref: "user"},
    date: {type: Date, default: Date.now},
    title: String,
    content: String,
    comments: [{
        user: {type: mg.Schema.Types.ObjectId, ref: "user"},
        text: String,
        date: {type: Date, default: Date.now}
    }],
    likes: [{type: mg.Schema.Types.ObjectId, ref: "user"}]
});

module.exports = mg.model('post', postSchema);