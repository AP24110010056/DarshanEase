const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    slotId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Slot'
    },
    tokenNumber: {
        type: String,
        required: true,
        unique: true
    },
    numberOfDevotees: {
        type: Number,
        default: 1
    },
    status: {
        type: String,
        required: true,
        enum: ['confirmed', 'cancelled', 'attended'],
        default: 'confirmed'
    }
}, {
    timestamps: true
});

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
