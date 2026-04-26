const Temple = require('../models/Temple');

const getTemples = async (req, res) => {
    const temples = await Temple.find({});
    res.json(temples);
};

const getTempleById = async (req, res) => {
    const temple = await Temple.findById(req.params.id);
    if (temple) {
        res.json(temple);
    } else {
        res.status(404).json({ message: 'Temple not found' });
    }
};

const createTemple = async (req, res) => {
    try {
        const { name, location, description, image } = req.body;
        const temple = await Temple.create({ name, location, description, image });
        res.status(201).json(temple);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateTemple = async (req, res) => {
    try {
        const { name, location, description, image } = req.body;
        const temple = await Temple.findById(req.params.id);

        if (temple) {
            temple.name = name || temple.name;
            temple.location = location || temple.location;
            temple.description = description || temple.description;
            temple.image = image || temple.image;

            const updatedTemple = await temple.save();
            res.json(updatedTemple);
        } else {
            res.status(404).json({ message: 'Temple not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteTemple = async (req, res) => {
    try {
        const temple = await Temple.findById(req.params.id);
        if (temple) {
            await temple.deleteOne();
            res.json({ message: 'Temple removed' });
        } else {
            res.status(404).json({ message: 'Temple not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getTemples, getTempleById, createTemple, updateTemple, deleteTemple };
