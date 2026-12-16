const Player = require('../models/player');

exports.addPlayer = async (req, res) => {
    try {
        const {
            name,
            dob,
            photoURL,
            birthplace,
            career,
            numberOfMatches,
            score,
            fifties,
            centuries,
            wickets,
            average
        } = req.body;
        // console.log(req.body);
        
        const newPlayer = await Player.create({
            name,
            dob,
            photoURL,
            birthplace,
            career,
            numberOfMatches,
            score,
            fifties,
            centuries,
            wickets,
            average

        });
        res.status(201).json({ success: true, player: newPlayer });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// Get All Players
exports.getAllPlayer = async (req, res) => {
    try {
        const players = await Player.findAll();

        res.status(200).json({
            success: true,
            players
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};


// Get Single Player
exports.getPlayer = async (req, res) => {
    try {
        const { id } = req.params;

        const player = await Player.findByPk(id);

        if (!player) {
            return res.status(404).json({
                success: false,
                message: "Player not found"
            });
        }

        res.status(200).json({
            success: true,
            player
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};

exports.updatePlayer = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            dob,
            photoURL,
            birthplace,
            career,
            numberOfMatches,
            score,
            fifties,
            centuries,
            wickets,
            average
        } = req.body;

        const player = await Player.findByPk(id);

        if (!player) {
            return res.status(404).json({
                success: false,
                message: "Player not found"
            });
        }

        await player.update({
            name,
            dob,
            photoURL,
            birthplace,
            career,
            numberOfMatches,
            score,
            fifties,
            centuries,
            wickets,
            average
        });

        res.status(200).json({
            success: true,
            message: "Player updated successfully",
            player
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};

// Delete Player
exports.deletePlayer = async (req, res) => {
    try {
        const { id } = req.params;

        const player = await Player.findByPk(id);

        if (!player) {
            return res.status(404).json({
                success: false,
                message: "Player not found"
            });
        }

        await player.destroy();

        res.status(200).json({
            success: true,
            message: "Player deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};