"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class tbl_patienttokens extends Model {
    static associate(models) {

      // Doctor relationship
      // tbl_patienttokens.belongsTo(models.tbl_doctors, {
      //   foreignKey: "doctorid",
      //   targetKey:"doctorid",
      //   as: "doctorid",
      // });
      tbl_patienttokens.belongsTo(models.tbl_doctors, {
        foreignKey: "doctorid",
        as: "doctor",
        targetKey: "id", 
      });

    }
  }

  tbl_patienttokens.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      doctorid: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      tokenno: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },

      isdeleted: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
      },

      addedon: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "tbl_patienttokens",
      tableName: "tbl_patienttokens",
      timestamps: false,
    }
  );

  return tbl_patienttokens;
};


