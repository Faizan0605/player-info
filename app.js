const express = require('express');
const cors = require('cors');
const sequelize = require('./util/database');
const playerRoute = require('./routes/playerRoute');
const playerSearchRoute = require('./routes/playerSearchRoute');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send("home page")
})
app.use('/player', playerRoute);

// Sync database and start server
sequelize.sync({ force: false })
    .then(() => {
        console.log('Database synced successfully.');
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })
    .catch(err => {
        console.error('Failed to sync database:', err);
    });