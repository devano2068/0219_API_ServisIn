require('dotenv').config();
const bcrypt = require('bcryptjs');
const sequelize = require('./config/db');
const { User } = require('./models');

(async () => {
  try {
    await sequelize.sync();
    const email = 'admin@servisin.com';
    const ada = await User.findOne({ where: { email } });
    if (ada) {
      console.log('Admin sudah ada');
    } else {
      await User.create({
        nama_lengkap: 'Admin ServisIn',
        email,
        no_hp: '081234567890',
        password_hash: await bcrypt.hash('admin123', 10),
        role: 'ADMIN',
      });
      console.log('Admin dibuat: admin@servisin.com / admin123');
    }
    process.exit(0);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
})();