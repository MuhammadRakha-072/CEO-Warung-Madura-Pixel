'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.Transaksi, { foreignKey: 'ItemId' });
    }
  }
  Item.init({
    nama: DataTypes.STRING,
    jenis: DataTypes.STRING,
    stok: DataTypes.INTEGER,
    kapasitas: DataTypes.INTEGER,
    hargaBeli: DataTypes.INTEGER,
    hargaJual: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Item',
  });
  return Item;
};