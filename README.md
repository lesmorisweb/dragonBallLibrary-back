# Dragon Ball Library Backend

Backend API para gestionar datos de personajes, planetas y sagas de Dragon Ball.

## Instalación

```bash
npm install
```

## Configuración

1. Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
NODE_ENV=development
```

## Uso

### 1. Iniciar la base de datos
Antes de ejecutar el servidor, debe poblar la base de datos con los datos de la API:

```bash
npm run seed
```

Este comando:
- Descargará todos los personajes, planetas y sagas de la API de Dragon Ball
- Creará la base de datos SQLite
- Populará las tablas con los datos

### 2. Iniciar el servidor

**Desarrollo (con reinicio automático):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## Endpoints disponibles

### Personajes
- `GET /api/characters` - Obtener todos los personajes
- `GET /api/characters/:id` - Obtener un personaje por ID
- `GET /api/characters/race/:race` - Obtener personajes por raza
- `GET /api/characters/gender/:gender` - Obtener personajes por género
- `GET /api/characters/affiliation/:affiliation` - Obtener personajes por afiliación

### Planetas
- `GET /api/planets` - Obtener todos los planetas
- `GET /api/planets/:id` - Obtener un planeta por ID

### Sagas
- `GET /api/sagas` - Obtener todas las sagas
- `GET /api/sagas/:id` - Obtener una saga por ID

### Health Check
- `GET /health` - Verificar estado del servidor

## Estructura del proyecto

```
.
├── src/
│   ├── index.js              # Punto de entrada del servidor
│   ├── database.js           # Configuración de Sequelize
│   └── services/
│       └── apiService.js     # Servicio para consumir la API de Dragon Ball
├── models/
│   ├── Character.js          # Modelo de personajes
│   ├── Planet.js             # Modelo de planetas
│   ├── Saga.js               # Modelo de sagas
│   └── index.js
├── controllers/
│   └── index.js              # Controladores de los endpoints
├── routes/
│   └── index.js              # Definición de rutas
├── scripts/
│   └── seed.js               # Script para poblar la BD
└── package.json
```

## Tecnologías utilizadas

- **Express.js** - Framework web
- **Sequelize** - ORM para Node.js
- **SQLite3** - Base de datos
- **Axios** - Cliente HTTP para consumir la API
- **CORS** - Middleware para CORS
- **dotenv** - Gestión de variables de entorno

## API externa

Datos obtenidos de: https://www.dragonball-api.com/api

## Licencia

ISC