const {Sequelize, DataTypes} = require('sequelize');

const sequelize = require('../utils/db.connection');

const Buses = sequelize.define('Buses',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    busName:{
        type:DataTypes.STRING,
        allowNull:false
    },
    totalSeats:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    availableSeats:{
        type:DataTypes.STRING,
        allowNull:false,
    }
})


module.exports = Buses;