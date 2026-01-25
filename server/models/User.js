
const db = require('../database-async');

class User {
    static async create(username, password, email, role = 'player') {
        const sql = 'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)';
        return await db.run(sql, [username, password, email, role]);
    }

    static async findByUsername(username) {
        const sql = 'SELECT * FROM users WHERE username = ?';
        return await db.get(sql, [username]);
    }

    static async findById(id) {
        const sql = 'SELECT id, username, email, role, createdAt FROM users WHERE id = ?';
        return await db.get(sql, [id]);
    }

    static async updatePassword(id, hashedPassword) {
        const sql = 'UPDATE users SET password = ? WHERE id = ?';
        return await db.run(sql, [hashedPassword, id]);
    }

    static async updateProfile(id, username, email, role) {
        // Dynamic update query building
        const updates = [];
        const params = [];

        if (username) {
            updates.push('username = ?');
            params.push(username);
        }
        if (email) {
            updates.push('email = ?');
            params.push(email);
        }
        if (role) {
            updates.push('role = ?');
            params.push(role);
        }

        if (updates.length === 0) return { changes: 0 };

        const sql = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
        params.push(id);

        return await db.run(sql, params);
    }

    static async findAll() {
        const sql = 'SELECT id, username, email, role FROM users';
        return await db.all(sql);
    }

    static async delete(id) {
        const sql = 'DELETE FROM users WHERE id = ?';
        return await db.run(sql, [id]);
    }
}

module.exports = User;
