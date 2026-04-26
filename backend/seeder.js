const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Temple = require('./models/Temple');
const Slot = require('./models/Slot');
const User = require('./models/User');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await Booking.deleteMany();
        await Slot.deleteMany();
        await Temple.deleteMany();
        await User.deleteMany();

        // Create Admin and Test Users (using .create to trigger password hashing middleware)
        const users = await User.create([
            { name: 'Admin User', email: 'admin@example.com', password: 'adminpassword', role: 'admin' },
            { name: 'Devotee User', email: 'user@example.com', password: 'userpassword', role: 'user' }
        ]);

        const temples = await Temple.insertMany([
            { 
                name: 'Tirumala Venkateswara Temple', 
                location: 'Tirupati, Andhra Pradesh', 
                description: 'The world\'s richest temple, dedicated to Lord Venkateswara. A symbol of divine grace.', 
                image: 'https://images.unsplash.com/photo-1600665324080-60b694200673?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Kashi Vishwanath Temple', 
                location: 'Varanasi, Uttar Pradesh', 
                description: 'One of the holiest shrines of Lord Shiva, located on the banks of the sacred Ganges.', 
                image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Golden Temple', 
                location: 'Amritsar, Punjab', 
                description: 'The holiest shrine of Sikhism, famous for its gold-plated architecture and spiritual aura.', 
                image: 'https://images.unsplash.com/photo-1588096383061-6cc99555139c?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Meenakshi Amman Temple', 
                location: 'Madurai, Tamil Nadu', 
                description: 'A historic landmark featuring vibrant gopurams and intricate stone carvings.', 
                image: 'https://images.unsplash.com/photo-1614749290204-7096e27a6f2b?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Somnath Temple', 
                location: 'Prabhas Patan, Gujarat', 
                description: 'The "Eternal Shrine," the first of the twelve sacred Jyotirlingas.', 
                image: 'https://images.unsplash.com/photo-1564507592333-c60657eaa0ae?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Kedarnath Temple', 
                location: 'Kedarnath, Uttarakhand', 
                description: 'A remote Himalayan temple dedicated to Lord Shiva, accessible only by foot or helicopter.', 
                image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Ramanathaswamy Temple', 
                location: 'Rameswaram, Tamil Nadu', 
                description: 'Famous for having the longest temple corridor in the world.', 
                image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Vaishno Devi Temple', 
                location: 'Katra, Jammu and Kashmir', 
                description: 'A cave temple nestled in the Trikuta Mountains, visited by millions annually.', 
                image: 'https://images.unsplash.com/photo-1621259182978-f09e5e2ca1ff?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Jagannath Temple', 
                location: 'Puri, Odisha', 
                description: 'Home to Lord Jagannath, famous for the majestic Ratha Yatra festival.', 
                image: 'https://images.unsplash.com/photo-1518671611121-02bea090a14a?auto=format&fit=crop&q=80&w=1200' 
            },
            { 
                name: 'Siddhivinayak Temple', 
                location: 'Mumbai, Maharashtra', 
                description: 'A spiritual oasis in the heart of Mumbai, dedicated to Lord Ganesha.', 
                image: 'https://images.unsplash.com/photo-1620055276329-c000d603a1d9?auto=format&fit=crop&q=80&w=1200' 
            }
        ]);

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dates = Array.from({ length: 14 }, (_, i) => {
            const d = new Date(today);
            d.setDate(d.getDate() + i);
            return d;
        });

        const slots = [];
        temples.forEach(temple => {
            dates.forEach(date => {
                slots.push({ templeId: temple._id, date, startTime: '08:00 AM', endTime: '10:00 AM', type: 'Normal', price: 0, maxVisitors: 200, bookedCount: 0 });
                slots.push({ templeId: temple._id, date, startTime: '11:00 AM', endTime: '12:00 PM', type: 'Special', price: 300, maxVisitors: 50, bookedCount: 0 });
                slots.push({ templeId: temple._id, date, startTime: '05:00 PM', endTime: '06:00 PM', type: 'VIP', price: 1500, maxVisitors: 10, bookedCount: 0 });
            });
        });

        await Slot.insertMany(slots);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Slot.deleteMany();
        await Temple.deleteMany();
        await User.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
