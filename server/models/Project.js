
const db = require('../database-async');

class Project {
    static async findAll() {
        const sql = 'SELECT * FROM projects';
        const projects = await db.all(sql);
        // Convert IDs to strings to match frontend expectation (as done in legacy controller)
        return projects.map(p => ({ ...p, id: p.id.toString() }));
    }

    static async findById(id) {
        const sql = 'SELECT * FROM projects WHERE id = ?';
        const project = await db.get(sql, [id]);
        if (project) {
            return { ...project, id: project.id.toString() };
        }
        return null;
    }

    static async create(projectData) {
        // Note: Assuming schema has defaults or these are provided. 
        // Legacy: name, currentVersion, status, lastUpdated, description, team, progress
        // But update method sends name, description, team, progress.
        // Let's support the fields used in the legacy seed and potential updates.

        // For now, let's keep it consistent with what might be POSTed. 
        // Actually, there is NO POST /api/projects in admin-server.js audit!
        // Wait, let's check admin-server.js again. 
        // Lines 80-157: GET, GET :id, PUT :id, DELETE :id.
        // There is NO CREATE PROJECT endpoint in the current admin-server.js! 
        // It seems projects were only seeded. 
        // I should add a create method just in case, or stick to what's needed.
        // Let's add it for completeness.
        return { error: "Not implemented in legacy API" };
    }

    static async update(id, { name, description, team, progress }) {
        const sql = `UPDATE projects SET 
                  name = COALESCE(?, name), 
                  description = COALESCE(?, description), 
                  team = COALESCE(?, team), 
                  progress = COALESCE(?, progress)
               WHERE id = ?`;
        return await db.run(sql, [name, description, team, progress, id]);
    }

    static async delete(id) {
        const sql = 'DELETE FROM projects WHERE id = ?';
        return await db.run(sql, [id]);
    }
}

module.exports = Project;
