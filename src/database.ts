import { Sequelize } from 'sequelize';
import path from 'path';
import { initCharacterModel } from '../models/characters/Character';
import { initPlanetModel } from '../models/planets/Planet';
import { initSagaModel } from '../models/saga/Saga';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../dragonball.db'),
  logging: false,
});

const Character = initCharacterModel(sequelize);
const Planet = initPlanetModel(sequelize);
const Saga = initSagaModel(sequelize);

// Definir relaciones
Character.belongsTo(Planet, {
  as: 'originPlanetData',
  foreignKey: 'originPlanet',
  targetKey: 'name',
});

export const db = {
  Character,
  Planet,
  Saga,
  sequelize,
};

export default db;
