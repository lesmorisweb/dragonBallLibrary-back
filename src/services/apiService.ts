import axios from 'axios';

const API_BASE_URL = 'https://www.dragonball-api.com/api';

export class ApiService {
  static async fetchCharacters(limit: number = 0): Promise<CharacterResponse[]> {
    try {
      const response = await axios.get<ApiResponse<CharacterResponse>>(
        `${API_BASE_URL}/characters`,
        {
          params: { limit },
        }
      );
      return response.data.items || [];
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching characters:', error.message);
      } else {
        console.error('Error fetching characters:', error);
      }
      throw error;
    }
  }

  static async fetchCharacterById(id: number): Promise<CharacterResponse> {
    try {
      const response = await axios.get<CharacterResponse>(
        `${API_BASE_URL}/characters/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`Error fetching character ${id}:`, error.message);
      } else {
        console.error(`Error fetching character ${id}:`, error);
      }
      throw error;
    }
  }

  static async fetchPlanets(limit: number = 0): Promise<PlanetResponse[]> {
    try {
      const response = await axios.get<ApiResponse<PlanetResponse>>(
        `${API_BASE_URL}/planets`,
        {
          params: { limit },
        }
      );
      return response.data.items || [];
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching planets:', error.message);
      } else {
        console.error('Error fetching planets:', error);
      }
      throw error;
    }
  }

  static async fetchPlanetById(id: number): Promise<PlanetResponse> {
    try {
      const response = await axios.get<PlanetResponse>(
        `${API_BASE_URL}/planets/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`Error fetching planet ${id}:`, error.message);
      } else {
        console.error(`Error fetching planet ${id}:`, error);
      }
      throw error;
    }
  }

  static async fetchSagas(limit: number = 0): Promise<SagaResponse[]> {
    try {
      const response = await axios.get<ApiResponse<SagaResponse>>(
        `${API_BASE_URL}/sagas`,
        {
          params: { limit },
        }
      );
      return response.data.items || [];
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching sagas:', error.message);
      } else {
        console.error('Error fetching sagas:', error);
      }
      throw error;
    }
  }

  static async fetchSagaById(id: number): Promise<SagaResponse> {
    try {
      const response = await axios.get<SagaResponse>(`${API_BASE_URL}/sagas/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`Error fetching saga ${id}:`, error.message);
      } else {
        console.error(`Error fetching saga ${id}:`, error);
      }
      throw error;
    }
  }
}

export default ApiService;
