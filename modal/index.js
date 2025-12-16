const User = require("./userModal");
const Bus = require("./busesModal");
const Booking = require("./bookingModal");

// User <=> Booking
User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });

// Bus <=> Booking
Bus.hasMany(Booking, { foreignKey: 'busId' });
Booking.belongsTo(Bus, { foreignKey: 'busId' });


module.exports = {
    User,
    Booking,
    Bus,
}