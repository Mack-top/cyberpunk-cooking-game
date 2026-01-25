
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.resolve(__dirname, '../server/platform.db');
const db = new sqlite3.Database(dbPath);

const createAdmin = (username, password, email) => {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const role = 'admin';

    db.serialize(() => {
        db.run('INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)',
            [username, hashedPassword, email, role],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        console.error(`Error: User '${username}' or email '${email}' already exists.`);
                    } else {
                        console.error("Error creating admin:", err.message);
                    }
                } else {
                    console.log(`Admin user '${username}' created successfully.`);
                }
                db.close();
            }
        );
    });
};

const args = process.argv.slice(2);
if (args.length !== 3) {
    console.log("Usage: node scripts/seed-admin.js <username> <password> <email>");
    process.exit(1);
}

const [username, password, email] = args;
createAdmin(username, password, email);
