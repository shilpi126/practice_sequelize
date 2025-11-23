const {Sequelize, DataTypes} = require('sequelize');

const sequelize = require('../utils/db.connection');

const Booking = sequelize.define('Booking',{
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    busId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    seatsBooked:{
        type:DataTypes.STRING,
        allowNull:false,
    },
})


module.exports = Booking;