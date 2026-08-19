'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class tbl_doctors extends Model {
  
    static associate(models) {
 
    }
  }
  tbl_doctors.init({
   
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true
    },
   
    doctorid: {
      type: DataTypes.INTEGER,
      allowNull: true
    },

    doctorname: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
   
    roomname: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
 
    addedon: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    tableName: 'tbl_doctors',    // Database table name
    modelName: 'tbl_doctors',    // Sequelize model name
  });
  return tbl_doctors;
};