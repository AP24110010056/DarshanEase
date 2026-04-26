const Slot = require('../models/Slot');

const getSlots = async (req, res) => {
    try {
        const { date, templeId } = req.query;
        let query = {};
        
        let queryDate;
        if (date) {
            queryDate = new Date(date);
            queryDate.setHours(0, 0, 0, 0);
            query.date = queryDate;
        }

        if (templeId) {
            query.templeId = templeId;
        }

        let slots = await Slot.find(query).populate('templeId');

        if (slots.length === 0 && queryDate && templeId) {
            const defaultSlots = [
                { templeId, date: queryDate, startTime: '08:00 AM', endTime: '10:00 AM', type: 'Normal', price: 0, maxVisitors: 200 },
                { templeId, date: queryDate, startTime: '11:00 AM', endTime: '12:00 PM', type: 'Special', price: 300, maxVisitors: 50 },
                { templeId, date: queryDate, startTime: '05:00 PM', endTime: '06:00 PM', type: 'VIP', price: 1500, maxVisitors: 10 }
            ];
            await Slot.insertMany(defaultSlots);
            slots = await Slot.find(query).populate('templeId');
        }

        res.json(slots);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch slots' });
    }
};

const createSlot = async (req, res) => {
    try {
        const { templeId, date, startTime, endTime, type, price, maxVisitors } = req.body;

        const slotDate = new Date(date);
        slotDate.setHours(0, 0, 0, 0);

        const slot = new Slot({
            templeId,
            date: slotDate,
            startTime,
            endTime,
            type,
            price,
            maxVisitors,
            bookedCount: 0
        });

        const createdSlot = await slot.save();
        res.status(201).json(createdSlot);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateSlot = async (req, res) => {
    const { maxVisitors, price, type } = req.body;
    const slot = await Slot.findById(req.params.id);

    if (slot) {
        slot.maxVisitors = maxVisitors || slot.maxVisitors;
        slot.price = price !== undefined ? price : slot.price;
        slot.type = type || slot.type;
        const updatedSlot = await slot.save();
        res.json(updatedSlot);
    } else {
        res.status(404).json({ message: 'Slot not found' });
    }
};

const deleteSlot = async (req, res) => {
    const slot = await Slot.findById(req.params.id);

    if (slot) {
        await slot.deleteOne();
        res.json({ message: 'Slot removed' });
    } else {
        res.status(404).json({ message: 'Slot not found' });
    }
};

module.exports = { getSlots, createSlot, updateSlot, deleteSlot };
