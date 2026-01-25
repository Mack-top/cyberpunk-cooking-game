
const db = require('../database-async');

class Game {
    static async findAll() {
        const sql = 'SELECT * FROM games';
        return await db.all(sql);
    }

    static async findById(id) {
        const sql = 'SELECT * FROM games WHERE id = ?';
        return await db.get(sql, [id]);
    }

    static async search(query) {
        const searchQuery = `%${query}%`;
        const sql = 'SELECT * FROM games WHERE title LIKE ? OR description LIKE ? OR genre LIKE ? OR developer LIKE ?';
        return await db.all(sql, [searchQuery, searchQuery, searchQuery, searchQuery]);
    }

    static async filter({ genre, developer, rating_min }) {
        let sql = "SELECT * FROM games WHERE 1=1";
        const params = [];

        if (genre) {
            sql += " AND genre = ?";
            params.push(genre);
        }
        if (developer) {
            sql += " AND developer = ?";
            params.push(developer);
        }
        if (rating_min) {
            sql += " AND rating >= ?";
            params.push(parseFloat(rating_min));
        }

        return await db.all(sql, params);
    }

    static async getRecommended() {
        const sql = 'SELECT * FROM games ORDER BY rating DESC LIMIT 5';
        return await db.all(sql);
    }

    static async getRecent() {
        const sql = 'SELECT * FROM games ORDER BY RANDOM() LIMIT 3';
        return await db.all(sql);
    }
}

module.exports = Game;
