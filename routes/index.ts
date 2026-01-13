import express, { Router } from 'express';
import {
  CharacterController,
  PlanetController,
  SagaController,
} from '../controllers';

const router: Router = express.Router();

// Character routes
router.get('/characters', CharacterController.getAllCharacters);
router.get('/characters/:id', CharacterController.getCharacterById);
router.get('/characters/race/:race', CharacterController.getCharactersByRace);
router.get('/characters/gender/:gender', CharacterController.getCharactersByGender);
router.get(
  '/characters/affiliation/:affiliation',
  CharacterController.getCharactersByAffiliation
);

// Planet routes
router.get('/planets', PlanetController.getAllPlanets);
router.get('/planets/:id', PlanetController.getPlanetById);

// Saga routes
router.get('/sagas', SagaController.getAllSagas);
router.get('/sagas/:id', SagaController.getSagaById);

export default router;
