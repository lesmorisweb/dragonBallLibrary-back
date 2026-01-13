interface ApiResponse<T> {
  items: T[];
  meta?: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

interface CharacterResponse {
  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;
  originPlanet?: {
    name: string;
  };
}

interface PlanetResponse {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
}

interface SagaResponse {
  id: number;
  name: string;
  title: string;
  description: string;
  image: string;
}
