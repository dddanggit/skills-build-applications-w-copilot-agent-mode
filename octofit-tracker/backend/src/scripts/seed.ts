/**
 * Seed script for OctoFit Tracker
 *
 * Seed the octofit_db database with test data.
 *
 * This module exports `seedDatabase()` which connects to the MongoDB instance
 * (env: `MONGODB_URI` or default `mongodb://localhost:27017/octofit_db`),
 * drops the database, and inserts representative test documents into the
 * collections used by the backend routes: `users`, `teams`, `workouts`,
 * `activities`, and `leaderboard`.
 *
 * Usage:
 *  - Run from the repository root: `npm --prefix octofit-tracker/backend run seed`
 *  - Or run from the backend folder: `cd octofit-tracker/backend && npm run seed`
 *  - Or call the POST `/init-populate-octofit_db` endpoint when the server
 *    is running to trigger the same seeding logic.
 *
 * The seeded documents are intentionally small and illustrative; expand them
 * as needed for more realistic testing. 
 */
import mongoose from 'mongoose';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

export async function seedDatabase() {
  try {
    const alreadyConnected = mongoose.connection.readyState === 1;
    if (!alreadyConnected) {
      await mongoose.connect(connectionString);
      console.log('Connected to octofit_db (seed)');
    }

    console.log('Seed the octofit_db database with test data.');
    const db = mongoose.connection.db;

    // Reset database for a clean seed
    await db.dropDatabase();

    // Seed users
    const users = [
      { name: 'Alice', email: 'alice@example.com', createdAt: new Date(), description: 'Enthusiastic runner and team leader' },
      { name: 'Bob', email: 'bob@example.com', createdAt: new Date(), description: 'Yoga enthusiast and wellness coach' },
      { name: 'Carlos', email: 'carlos@example.com', createdAt: new Date(), description: 'Weekend cyclist and data analyst' },
    ];
    const usersResult = await db.collection('users').insertMany(users);

    // Seed teams (reference user ids)
    const teams = [
      { name: 'Team Alpha', members: [usersResult.insertedIds[0], usersResult.insertedIds[1]], description: 'Competitive running team focused on speed and distance' },
      { name: 'Team Beta', members: [usersResult.insertedIds[2]], description: 'Casual group that emphasizes consistency and fun' },
    ];
    await db.collection('teams').insertMany(teams);

    // Seed workouts
    const workouts = [
      { title: 'Morning Run', durationMin: 30, calories: 300, user: usersResult.insertedIds[0], date: new Date(), description: 'Easy paced 5km run to start the day' },
      { title: 'Evening Yoga', durationMin: 45, calories: 200, user: usersResult.insertedIds[1], date: new Date(), description: 'Hatha flow focusing on flexibility and breath' },
    ];
    await db.collection('workouts').insertMany(workouts);

    // Seed activities
    const activities = [
      { user: usersResult.insertedIds[0], type: 'run', distanceKm: 5, date: new Date(), description: 'Neighborhood 5km route with light hills' },
      { user: usersResult.insertedIds[1], type: 'yoga', durationMin: 45, date: new Date(), description: 'Evening session focusing on core and balance' },
    ];
    await db.collection('activities').insertMany(activities);

    // Seed leaderboard
    const leaderboard = [
      { user: usersResult.insertedIds[0], score: 1500, description: 'Top scorer based on recent activity' },
      { user: usersResult.insertedIds[1], score: 1200, description: 'Consistent contributor across activities' },
      { user: usersResult.insertedIds[2], score: 900, description: 'New member with growing activity' },
    ];
    await db.collection('leaderboard').insertMany(leaderboard);

    console.log('Database seeding complete');

    // Only disconnect if this function opened the connection
    if (!alreadyConnected) {
      await mongoose.disconnect();
    }
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

export default seedDatabase;

// If executed directly (e.g. `npm run seed`), run the seeder
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
