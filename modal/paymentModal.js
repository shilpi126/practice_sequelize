const {Sequelize, DataTypes} = require('sequelize');

const sequelize = require('../utils/db.connection');

const Payment = sequelize.define('Payment',{
    bookingId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    amount:{
        type:DataTypes.FLOAT,
        allowNull:false
    },
    status:{
        type:DataTypes.STRING,
        defaultValue:'Pending',
    },
})


module.exports = Payment;