const mongoose = require('mongoose');

const slotSchema = mongoose.Schema({
    templeId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Temple'
    },
    date: {
        type: Date,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['Normal', 'Special', 'VIP'],
        default: 'Normal'
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    maxVisitors: {
        type: Number,
        required: true,
        default: 50
    },
    bookedCount: {
        type: Number,
        required: true,
        default: 0
    }
}, {
    timestamps: true
});

const Slot = mongoose.model('Slot', slotSchema);

module.exports = Slot;
