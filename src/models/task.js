const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 500
    },
    completed: {
        type: Boolean,
        default: false
    }
}, {
    // O Mongoose cria e mantém createdAt e updatedAt
    timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
