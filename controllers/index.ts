import { Request, Response } from 'express';
import db from '../src/database';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  message?: string;
  error?: string;
}

export class CharacterController {
  static async getAllCharacters(req: Request, res: Response): Promise<void> {
    try {
      const characters = await db.Character.findAll();
      res.json({
        success: true,
        data: characters,
        count: characters.length,
      } as ApiResponse<typeof characters>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching characters',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getCharacterById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const character = await db.Character.findByPk(Number(id));

      if (!character) {
        res.status(404).json({
          success: false,
          message: 'Character not found',
        } as ApiResponse<null>);
        return;
      }

      res.json({
        success: true,
        data: character,
      } as ApiResponse<typeof character>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching character',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getCharactersByRace(req: Request, res: Response): Promise<void> {
    try {
      const { race } = req.params;
      const characters = await db.Character.findAll({
        where: { race },
      });

      res.json({
        success: true,
        data: characters,
        count: characters.length,
      } as ApiResponse<typeof characters>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching characters by race',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getCharactersByGender(req: Request, res: Response): Promise<void> {
    try {
      const { gender } = req.params;
      const characters = await db.Character.findAll({
        where: { gender },
      });

      res.json({
        success: true,
        data: characters,
        count: characters.length,
      } as ApiResponse<typeof characters>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching characters by gender',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getCharactersByAffiliation(req: Request, res: Response): Promise<void> {
    try {
      const { affiliation } = req.params;
      const characters = await db.Character.findAll({
        where: { affiliation },
      });

      res.json({
        success: true,
        data: characters,
        count: characters.length,
      } as ApiResponse<typeof characters>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching characters by affiliation',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }
}

export class PlanetController {
  static async getAllPlanets(req: Request, res: Response): Promise<void> {
    try {
      const planets = await db.Planet.findAll();
      res.json({
        success: true,
        data: planets,
        count: planets.length,
      } as ApiResponse<typeof planets>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching planets',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getPlanetById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const planet = await db.Planet.findByPk(Number(id));

      if (!planet) {
        res.status(404).json({
          success: false,
          message: 'Planet not found',
        } as ApiResponse<null>);
        return;
      }

      res.json({
        success: true,
        data: planet,
      } as ApiResponse<typeof planet>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching planet',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }
}

export class SagaController {
  static async getAllSagas(req: Request, res: Response): Promise<void> {
    try {
      const sagas = await db.Saga.findAll();
      res.json({
        success: true,
        data: sagas,
        count: sagas.length,
      } as ApiResponse<typeof sagas>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching sagas',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }

  static async getSagaById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const saga = await db.Saga.findByPk(Number(id));

      if (!saga) {
        res.status(404).json({
          success: false,
          message: 'Saga not found',
        } as ApiResponse<null>);
        return;
      }

      res.json({
        success: true,
        data: saga,
      } as ApiResponse<typeof saga>);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({
        success: false,
        message: 'Error fetching saga',
        error: errorMessage,
      } as ApiResponse<null>);
    }
  }
}
