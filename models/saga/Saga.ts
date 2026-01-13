import { DataTypes, Sequelize, Model } from 'sequelize';
import { SagaAttributes } from './saga.types';

export class Saga extends Model<SagaAttributes> implements SagaAttributes {
  public id!: number;
  public name!: string;
  public title!: string | null;
  public description!: string | null;
  public image!: string | null;
}

export const initSagaModel = (sequelize: Sequelize): typeof Saga => {
  Saga.init(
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
      title: {
        type: DataTypes.STRING,
        allowNull: true,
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
      tableName: 'sagas',
    }
  );

  return Saga;
};
