const Booking = require('../models/Booking');
const Slot = require('../models/Slot');

const createBooking = async (req, res) => {
    try {
        const { slotId, numberOfDevotees = 1 } = req.body;
        const slot = await Slot.findById(slotId);

        if (!slot) {
            return res.status(404).json({ message: 'Slot not found' });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (new Date(slot.date) < today) {
            return res.status(400).json({ message: 'Cannot book for a past date' });
        }

        if (slot.bookedCount + numberOfDevotees > slot.maxVisitors) {
            return res.status(400).json({ message: 'Not enough spots available for this group size' });
        }

        const tokenNumber = 'DE' + Math.floor(100000 + Math.random() * 900000);
        const booking = await Booking.create({
            userId: req.user._id,
            slotId,
            tokenNumber,
            numberOfDevotees
        });

        slot.bookedCount += numberOfDevotees;
        await slot.save();

        res.status(201).json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message || 'Booking creation failed' });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id }).populate({
            path: 'slotId',
            populate: { path: 'templeId' }
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bookings' });
    }
};

const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('userId', 'name email').populate({
            path: 'slotId',
            populate: { path: 'templeId' }
        });
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch all bookings' });
    }
};

const updateBookingStatus = async (req, res) => {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
        booking.status = status || booking.status;
        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } else {
        res.status(404).json({ message: 'Booking not found' });
    }
};

module.exports = { createBooking, getMyBookings, getAllBookings, updateBookingStatus };
