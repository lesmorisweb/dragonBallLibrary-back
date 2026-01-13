import 'dotenv/config';
import ApiService from '../src/services/apiService';
import { db } from '../src/database';

const seedDatabase = async (): Promise<void> => {
  try {
    console.log('🔄 Sincronizando base de datos...');
    await db.sequelize.sync({ force: true });
    console.log('✓ Base de datos sincronizada\n');

    // Fetch and save characters
    console.log('📥 Descargando personajes de la API...');
    const characters = await ApiService.fetchCharacters(0);
    console.log(`✓ ${characters.length} personajes obtenidos`);

    console.log('💾 Guardando personajes en la BD...');
    for (const char of characters) {
      await db.Character.create({
        id: char.id,
        name: char.name,
        ki: char.ki,
        maxKi: char.maxKi,
        race: char.race,
        gender: char.gender,
        description: char.description,
        image: char.image,
        affiliation: char.affiliation,
        originPlanet: char.originPlanet?.name || null,
      });
    }
    console.log(`✓ ${characters.length} personajes guardados\n`);

    // Fetch and save planets
    console.log('📥 Descargando planetas de la API...');
    const planets = await ApiService.fetchPlanets(0);
    console.log(`✓ ${planets.length} planetas obtenidos`);

    console.log('💾 Guardando planetas en la BD...');
    for (const planet of planets) {
      await db.Planet.create({
        id: planet.id,
        name: planet.name,
        isDestroyed: planet.isDestroyed,
        description: planet.description,
        image: planet.image,
      });
    }
    console.log(`✓ ${planets.length} planetas guardados\n`);

    // Fetch and save sagas
    console.log('📥 Descargando sagas de la API...');
    const sagas = await ApiService.fetchSagas(0);
    console.log(`✓ ${sagas.length} sagas obtenidas`);

    console.log('💾 Guardando sagas en la BD...');
    for (const saga of sagas) {
      await db.Saga.create({
        id: saga.id,
        name: saga.name,
        title: saga.title,
        description: saga.description,
        image: saga.image,
      });
    }
    console.log(`✓ ${sagas.length} sagas guardadas\n`);

    console.log('✅ ¡Base de datos poblada exitosamente!');
    console.log(
      `📊 Total de registros: ${characters.length} personajes, ${planets.length} planetas, ${sagas.length} sagas`
    );

    await db.sequelize.close();
    process.exit(0);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ Error poblando la base de datos:', errorMessage);
    process.exit(1);
  }
};

seedDatabase();
