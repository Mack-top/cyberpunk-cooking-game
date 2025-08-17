const { initDatabase } = require('./database'); // Ensure database is initialized
const { getBackendPort, BACKEND_PORTS } = require('./port-manager');
const startPlayerServer = require('./player-server');
const startAdminServer = require('./admin-server');

async function startServers() {
  const db = await initDatabase();

  console.log('Finding available backend ports...');
  
  try {
    // 获取主服务器端口（首选5001，备选5002-5004）
    const playerPort = await getBackendPort();
    
    // 管理服务器使用下一个可用端口
    const remainingPorts = BACKEND_PORTS.filter(port => port !== playerPort);
    let adminPort;
    
    if (remainingPorts.length > 0) {
      // 简单选择下一个端口作为管理端口
      adminPort = remainingPorts[0];
      console.log(`Admin server will use port: ${adminPort}`);
    } else {
      throw new Error('No available port for admin server');
    }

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
    console.error('Please check if ports are available and try again.');
    process.exit(1);
  }
}

startServers().catch(error => {
  console.error('❌ Startup failed:', error);
  process.exit(1);
});
