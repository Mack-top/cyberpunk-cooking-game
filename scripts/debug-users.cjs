
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '../server/platform.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    console.log('--- Current Users ---');
    db.all("SELECT id, username, email, role, password FROM users", (err, rows) => {
        if (err) {
            console.error(err);
            return;
        }
        rows.forEach(row => {
            console.log(`ID: ${row.id}, User: ${row.username}, Role: ${row.role}, Hash: ${row.password.substring(0, 10)}...`);
        });

        // Delete admin_secure to allow clean slate
        const targetUser = 'admin_secure';
        db.run("DELETE FROM users WHERE username = ?", [targetUser], (err) => {
            if (err) {
                console.error("Error deleting user:", err);
            } else {
                console.log(`\nDeleted user '${targetUser}' (if existed) to allow fresh seed.`);
            }
            db.close();
        });
    });
});
