const { DataTypes } = require('sequelize');
const sequelize = require('../util/database');

const Player = sequelize.define('player', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dob: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    photoURL: {
        type: DataTypes.STRING,
        allowNull: true
    },
    birthplace: {
        type: DataTypes.STRING,
        allowNull: true
    },
    career: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    numberOfMatches: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    score: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    fifties: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    centuries: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    wickets: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    average: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

module.exports = Player;