const { Op, fn, col, where } = require('sequelize');
const Player = require('../models/player');

exports.searchPlayer = async (req, res) => {
    try {
        const { name } = req.query;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Please provide player name"
            });
        }


        const players = await Player.findAll({
            where: where(
                fn('LOWER', col('name')),
                {
                    [Op.like]: `%${name.toLowerCase()}%`
                }
            )
        });

        res.status(200).json({
            success: true,
            count: players.length,
            players
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
};