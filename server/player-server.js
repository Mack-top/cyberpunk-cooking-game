const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tcb = require('tcb-admin-node'); // Import tcb-admin-node

require('dotenv').config(); // Load environment variables

const User = require('./models/User'); // Import User Model
const Game = require('./models/Game'); // Import Game Model

// Export a function that takes the db instance (kept for signature compatibility but unused for DAL)
module.exports = (dbIgnored) => {
  const app = express();
  const port = process.env.PLAYER_SERVER_PORT || 13001; // Use env port
  const JWT_SECRET = process.env.JWT_SECRET || 'default_dev_secret'; // Use env secret

  // Initialize CloudBase Admin SDK
  // Replace 'YOUR_CLOUD_BASE_SECRET_ID', 'YOUR_CLOUD_BASE_SECRET_KEY', 'YOUR_CLOUD_BASE_ENV_ID' with your actual credentials
  tcb.init({
    secretId: 'YOUR_CLOUD_BASE_SECRET_ID',
    secretKey: 'YOUR_CLOUD_BASE_SECRET_KEY',
    env: 'YOUR_CLOUD_BASE_ENV_ID'
  });

  app.use(cors());
  app.use(express.json());
  app.use(express.json());

  // Root route for server verification
  app.get('/', (req, res) => {
    console.log('Player server root route hit');
    res.json({
      status: 'success',
      service: 'Player Server',
      message: 'Player server is running successfully',
      version: '1.0.0'
    });
  });

  app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded files

  // Helper function to log activities (if needed for player actions)
  // TODO: Create Activity/Log Model if this persists
  const logActivity = (type, description) => {
    // Legacy direct DB call for logging, kept simple for now or refactor later
    // For now we skip or implement basic async logger if critical.
    // console.log(`[Activity] ${type}: ${description}`);
  };

  // Middleware to verify JWT
  const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401); // No token, unauthorized

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.sendStatus(403); // Token invalid or expired, forbidden
      req.user = user; // Attach user payload to request
      next();
    });
  };

  // --- API for User Authentication (Player-facing) ---

  // Register
  app.post('/api/register', async (req, res) => {
    try {
      // SECURITY: Ignore 'role' from body to prevent privilege escalation
      const { username, password, email } = req.body;
      const role = 'player'; // Force role to player

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
      }

      const existingUser = await User.findByUsername(username);
      if (existingUser) {
        return res.status(409).json({ message: 'Username already exists.' });
      }

      // Hash password
      const hashedPassword = bcrypt.hashSync(password, 10); // 10 is the salt rounds
      const userRole = role;

      const result = await User.create(username, hashedPassword, email, userRole);

      const token = jwt.sign({ id: result.id, username: username, role: userRole }, JWT_SECRET, { expiresIn: '1h' });
      // logActivity('用户注册', `新用户注册: ${username} (角色: ${userRole})`);

      res.status(201).json({ message: 'User registered successfully.', token: token, user: { id: result.id, username, email, role: userRole } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

  // Login
  app.post('/api/login', async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
      }

      const user = await User.findByUsername(username);
      if (!user) {
        return res.status(401).json({ message: 'Invalid username or password.' });
      }

      // Compare password
      const passwordIsValid = bcrypt.compareSync(password, user.password);
      if (!passwordIsValid) {
        return res.status(401).json({ message: 'Invalid username or password.' });
      }

      const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
      // logActivity('用户登录', `用户登录成功: ${username} (角色: ${user.role})`);
      res.json({ message: 'Login successful!', token: token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

  // --- API for Player-facing Games ---

  // GET all games
  app.get('/api/player/games', async (req, res) => {
    try {
      const rows = await Game.findAll();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // Get recommended games (simple example: top-rated games)
  app.get('/api/player/games/recommended', async (req, res) => {
    try {
      const rows = await Game.getRecommended();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // Get recently played games (placeholder, would need a 'played_games' table or similar in a real app)
  app.get('/api/player/games/recent', async (req, res) => {
    try {
      const rows = await Game.getRecent();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // Search games
  app.get('/api/player/games/search', async (req, res) => {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "Search query is required." });
    }
    try {
      const rows = await Game.search(query);
      res.json(rows);
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // Filter games
  app.get('/api/player/games/filter', async (req, res) => {
    const { genre, developer, rating_min } = req.query;
    try {
      const rows = await Game.filter({ genre, developer, rating_min });
      res.json(rows);
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // GET a single game by id
  app.get('/api/player/games/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    try {
      const row = await Game.findById(id);
      if (row) {
        res.json(row);
      } else {
        res.status(404).json({ "message": "Game not found" });
      }
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // --- API for Player Data Management ---

  // GET player profile (assuming userId is passed, e.g., from a session or token)
  app.get('/api/player/profile/:userId', async (req, res) => {
    const userId = parseInt(req.params.userId, 10);
    try {
      const user = await User.findById(userId);
      if (user) {
        res.json(user);
      } else {
        res.status(404).json({ "message": "User not found" });
      }
    } catch (err) {
      res.status(500).json({ "error": err.message });
    }
  });

  // PUT (update) player profile
  app.put('/api/player/profile/:userId', async (req, res) => {
    const userId = parseInt(req.params.userId, 10);
    const { username, email } = req.body;

    if (!username && !email) {
      return res.status(400).json({ message: "No fields to update." });
    }

    try {
      const result = await User.updateProfile(userId, username, email);
      if (result.changes === 0) {
        return res.status(404).json({ message: "User not found or no changes made." });
      }
      res.json({ message: "Profile updated successfully", changes: result.changes });
    } catch (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ message: 'Username or email already exists.' });
      }
      res.status(500).json({ "error": err.message });
    }
  });

  // GET player game history
  app.get('/api/player/history/:userId', (req, res) => {
    const userId = parseInt(req.params.userId, 10);
    db.all("SELECT gh.*, g.title as gameTitle, g.coverImage as gameCoverImage FROM game_history gh JOIN games g ON gh.gameId = g.id WHERE gh.userId = ? ORDER BY gh.lastPlayed DESC", [userId], (err, rows) => {
      if (err) {
        res.status(500).json({ "error": err.message });
        return;
      }
      res.json(rows);
    });
  });

  // GET player achievements
  app.get('/api/player/achievements/:userId', (req, res) => {
    const userId = parseInt(req.params.userId, 10);
    db.all("SELECT a.*, g.title as gameTitle FROM achievements a LEFT JOIN games g ON a.gameId = g.id WHERE a.userId = ? ORDER BY a.unlockedAt DESC", [userId], (err, rows) => {
      if (err) {
        res.status(500).json({ "error": err.message });
        return;
      }
      res.json(rows);
    });
  });

  app.listen(port, () => {
    console.log(`Player server listening at http://localhost:${port}`);
  });
};
