const User = require('./User');
const Service = require('./Service');
const Technician = require('./Technician');
const Booking = require('./Booking');
const Transaction = require('./Transaction');

User.hasMany(Booking, { foreignKey: 'id_user' });
Booking.belongsTo(User, { foreignKey: 'id_user' });

Service.hasMany(Booking, { foreignKey: 'id_service' });
Booking.belongsTo(Service, { foreignKey: 'id_service' });

Technician.hasMany(Booking, { foreignKey: 'id_technician' });
Booking.belongsTo(Technician, { foreignKey: 'id_technician' });

Booking.hasOne(Transaction, { foreignKey: 'id_booking' });
Transaction.belongsTo(Booking, { foreignKey: 'id_booking' });

module.exports = { User, Service, Technician, Booking, Transaction };