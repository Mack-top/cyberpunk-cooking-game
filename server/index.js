const { initDatabase } = require('./database'); // Ensure database is initialized
const { getBackendPort, BACKEND_PORTS } = require('./port-manager');
const startPlayerServer = require('./player-server');
const startAdminServer = require('./admin-server');

async function startServers() {
  const db = await initDatabase();

  const playerPort = 13001;
  const adminPort = 13002;

  try {
    // Start the player server
    console.log(`Starting player server on port ${playerPort}...`);
    startPlayerServer(db, playerPort);

    // Start the admin server  
    console.log(`Starting admin server on port ${adminPort}...`);
    startAdminServer(db, adminPort);

    console.log('✅ All backend services started successfully!');
    console.log(`🎮 Player Server: http://localhost:${playerPort}`);
    console.log(`⚙️  Admin Server: http://localhost:${adminPort}`);

  } catch (error) {
    console.error('❌ Failed to start servers:', error.message);
    process.exit(1);
  }
}

startServers().catch(error => {
  console.error('❌ Startup failed:', error);
  process.exit(1);
});
