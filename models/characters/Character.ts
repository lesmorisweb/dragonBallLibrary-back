import { DataTypes, Sequelize, Model } from 'sequelize';
import { CharacterAttributes } from '../characters/charatcers.type';


export class Character extends Model<CharacterAttributes> implements CharacterAttributes {
  public id!: number;
  public name!: string;
  public ki!: string | null;
  public maxKi!: string | null;
  public race!: string | null;
  public gender!: string | null;
  public description!: string | null;
  public image!: string | null;
  public affiliation!: string | null;
  public originPlanet!: string | null;
}

export const initCharacterModel = (sequelize: Sequelize): typeof Character => {
  Character.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: false,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      ki: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      maxKi: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      race: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      gender: {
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
      affiliation: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      originPlanet: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      timestamps: false,
      tableName: 'characters',
    }
  );

  return Character;
};
