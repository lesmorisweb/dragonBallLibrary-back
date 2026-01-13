import { DataTypes, Sequelize, Model } from 'sequelize';
import { PlanetAttributes } from './planets.types';

export class Planet extends Model<PlanetAttributes> implements PlanetAttributes {
  public id!: number;
  public name!: string;
  public isDestroyed!: boolean;
  public description!: string | null;
  public image!: string | null;
}

export const initPlanetModel = (sequelize: Sequelize): typeof Planet => {
  Planet.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      isDestroyed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      image: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: false,
      tableName: 'planets',
    }
  );

  return Planet;
};
