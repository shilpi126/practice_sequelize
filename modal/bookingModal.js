const {Sequelize, DataTypes} = require('sequelize');

const sequelize = require('../utils/db.connection');

const Booking = sequelize.define('Booking',{
    
    seatsBooked:{
        type:DataTypes.STRING,
        allowNull:false,
    },
})


module.exports = Booking;