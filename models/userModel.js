const {Sequelize,DataTypes}= require('sequelize');
const sequelize = require('../utils/db-connection');

const User = sequelize.define('UserDetail', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: DataTypes.STRING,
  phone: DataTypes.STRING,
  email: DataTypes.STRING
});

module.exports = User;
