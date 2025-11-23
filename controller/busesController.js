const { Op } = require('sequelize');

const Buses = require("../modal/busesModal")


const addBusData = async (req,res) => {
    const {busName, totalSeats, availableSeats}=req.body;

    try{
        const Bus = await Buses.create({
            busName:busName,
            totalSeats:totalSeats,
            availableSeats:availableSeats
        })

        console.log(Bus);
        res.status(201).send(`User with name : ${busName} is created`);

    }catch(err){
        res.status(500).send('Unable to make an entry.');
    }
}



const availableSeatData = async (req,res) => {
    const seatCount = Number(req.params.seats);
    console.log(seatCount);

    try{
       const buses = await Buses.findAll({
      where: {
        availableSeats: {
          [Op.gt]: seatCount,   // availableSeats > seatCount
        },
      },
    });

        console.log(buses);
        res.status(200).send(buses);

    }catch(err){
        res.status(500).send(err.message);
    }
}

module.exports = {
    addBusData,
    availableSeatData
};