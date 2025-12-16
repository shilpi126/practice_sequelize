const { Op } = require('sequelize');
const Booking = require("../modal/bookingModal")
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


const createBooking = async (req,res) => {
  const {userId,busId,seatsBooked} = req.body;
    try{
        const booking = await Booking.create({
            userId,
            busId,
            seatsBooked
        })

        console.log(booking);

        res.status(201).json(`booking created successfully : ${booking} is created`);

    }catch(err){
        res.status(500).json('Unable to make an entry.');
    }
}


const getAllBooking = async (req,res) => {

    try{
      const booking = await Booking.findAll({
      include: [
        { model: User, attributes: ["name", "email"] },
        { model: Bus, attributes: ["busName"] }
      ]
    });

        console.log(booking);

        res.status(201).json(`booking successfully : ${booking} is created`);

    }catch(err){
        res.status(500).json('Unable to make an entry.');
    }
}


const getUserBooking = async (req,res) => {

    try{
       const booking = await Booking.findAll({
      where: { userId: req.params.id },
      include: [
        {
          model: Bus,
          attributes: ["busName"]
        }
      ]
    });
        console.log(booking);

        res.status(201).json(`booking successfully : ${booking} is created`);

    }catch(err){
        res.status(500).json('Unable to make an entry.');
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
        res.status(200).json(buses);

    }catch(err){
        res.status(500).json(err.message);
    }
}



module.exports = {
    addBusData,
    createBooking,
    getAllBooking,
    getUserBooking,
    availableSeatData
};