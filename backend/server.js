const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/healthtracker')
    .then(() => console.log('MongoDB connected successfully!'))
    .catch((error) => console.error('Error connecting to MongoDB:', error));

const healthDataSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    steps: Number,
    caloriesBurned: Number,
    distanceCovered: Number,
    weight: Number,
});

const HealthData = mongoose.model('HealthData', healthDataSchema);

// Seed Data
const seedData = async () => {
    try {
        const existingData = await HealthData.find();
        if (existingData.length === 0) {
            await HealthData.insertMany([
                { date: new Date('2022-01-01'), steps: 5000, caloriesBurned: 200, distanceCovered: 2.5, weight: 70 },
                { date: new Date('2022-01-02'), steps: 8000, caloriesBurned: 300, distanceCovered: 3.2, weight: 69 },
            ]);
            console.log('Data seeded successfully.');
        }
    } catch (error) {
        console.error('Error seeding data:', error.message);
    }
};

seedData();

// Get all tracks
app.get('/tracks', async (req, res) => {
    try {
        const allTracks = await HealthData.find();
        res.json(allTracks);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get tracks for a particular day
app.get('/tracks/date/:date', async (req, res) => {
    const requestedDate = new Date(req.params.date);
    requestedDate.setUTCHours(0, 0, 0, 0);

    try {
        const tracksForDay = await HealthData.find({
            date: {
                $gte: requestedDate,
                $lt: new Date(requestedDate.getTime() + 24 * 60 * 60 * 1000)
            }
        });
        res.json(tracksForDay);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Update track by ID
app.put('/tracks/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const updatedTrack = await HealthData.findByIdAndUpdate(id, req.body, { new: true });

        if (updatedTrack) {
            res.json(updatedTrack);
        } else {
            res.status(404).json({ error: 'Track not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => console.log('Server is running on port ${PORT}'))