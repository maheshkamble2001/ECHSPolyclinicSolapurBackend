'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class tbl_adminusers extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      // tbl_adminusers.belongsTo(models.tbl_usertypes, {
      //   foreignKey: 'UserTypeID',
      //   as: 'usersType'
      // });

      // tbl_adminusers.belongsTo(models.tbl_states, {
      //   foreignKey: 'StateID',
      //   as: 'State'
      // });

      // tbl_adminusers.belongsTo(models.tbl_clients, {
      //   foreignKey: 'ClientID',
      //   as: 'Client'
      // });
      // tbl_adminusers.belongsTo(models.tbl_employees, {
      //   foreignKey: 'EmployeeID',
      //   as: 'Employee'
      // });

    }
  }
  tbl_adminusers.init({
    UserID: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true
    },
    UserTypeID: DataTypes.INTEGER,
    FirstName: DataTypes.STRING,
    LastName: DataTypes.STRING,
    EmailID: DataTypes.STRING,
    SocialID: DataTypes.STRING,
    ClientID:{ type: DataTypes.INTEGER, allowNull: true },
    EmployeeID:{ type: DataTypes.INTEGER, allowNull: true },
    UserName: DataTypes.STRING,
    Password: DataTypes.STRING,
    Mobile: DataTypes.STRING,
    Phone: DataTypes.STRING,
    Address: DataTypes.STRING,
    City: DataTypes.STRING,
    StateID: DataTypes.STRING,
    ZipCode: DataTypes.STRING,
    Status: DataTypes.BOOLEAN,
    IsDeleted: DataTypes.BOOLEAN,
    AddedOn: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
  }, {
    sequelize,
    tableName: 'tbl_adminusers',
    modelName: 'tbl_adminusers',
  });
  return tbl_adminusers;
};