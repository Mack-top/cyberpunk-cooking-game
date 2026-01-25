
const http = require('http');

const PLAYER_PORT = 13001;
const ADMIN_PORT = 13002;

// Utility to make HTTP requests
const request = (port, path, method, data, headers = {}) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: port,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, body: body ? JSON.parse(body) : null });
                } catch (e) {
                    resolve({ status: res.statusCode, body: body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
};

async function verify() {
    console.log('--- Starting Security Verification ---');

    // Test 1: Try to register as admin (Should fail/ignore role)
    console.log('\n[Test 1] Attempting to register as "admin" via Player API...');
    try {
        const username = `hacker_${Date.now()}`;
        const res = await request(PLAYER_PORT, '/api/register', 'POST', {
            username: username,
            password: 'password123',
            email: `${username}@hack.com`,
            role: 'admin' // Malicious attempt
        });

        if (res.status === 201) {
            if (res.body.user.role === 'player') {
                console.log('✅ PASS: Registration succeeded but role was forced to "player".');
            } else if (res.body.user.role === 'admin') {
                console.error('❌ FAIL: Critical! User registered as "admin".');
                process.exit(1);
            } else {
                console.warn(`⚠️  WARNING: Unknown role "${res.body.user.role}".`);
            }
        } else {
            console.log(`ℹ️  Note: Registration returned ${res.status}. ${JSON.stringify(res.body)}`);
        }
    } catch (e) {
        // If server is not running, we fail.
        console.error('❌ Error connecting to Player Server. Is it running?');
        console.error(e.message);
        process.exit(1);
    }

    // Test 2: Access Admin API without token (Should be 401)
    console.log('\n[Test 2] Accessing Admin API without token...');
    try {
        const res = await request(ADMIN_PORT, '/api/projects', 'GET');
        if (res.status === 401) {
            console.log('✅ PASS: Admin API rejected request without token (401).');
        } else {
            console.error(`❌ FAIL: Expected 401, got ${res.status}. Body:`, res.body);
            process.exit(1);
        }
    } catch (e) {
        console.error('❌ Error connecting to Admin Server.', e.message);
        process.exit(1);
    }

    // Test 3: Login as seeded admin and access Admin API (Should be 200)
    console.log('\n[Test 3] Logging in as Admin and accessing Admin API...');
    // First, login via Player API (Admin login logic usually shared or admin user exists in same DB)
    // Assuming player-server handles login for all users.
    try {
        const loginRes = await request(PLAYER_PORT, '/api/login', 'POST', {
            username: 'admin_secure',
            password: 'SecurePass123!'
        });

        if (loginRes.status === 200 && loginRes.body.token) {
            console.log('✅ PASS: Admin login successful.');
            const token = loginRes.body.token;

            // Now access Admin API
            const adminRes = await request(ADMIN_PORT, '/api/projects', 'GET', null, {
                'Authorization': `Bearer ${token}`
            });

            if (adminRes.status === 200) {
                console.log('✅ PASS: Admin API access successful with valid token.');
            } else {
                console.error(`❌ FAIL: Admin API rejected valid token. Status: ${adminRes.status}`);
                process.exit(1);
            }

        } else {
            console.error('❌ FAIL: Admin login failed.', loginRes.body);
            process.exit(1);
        }
    } catch (e) {
        console.error('❌ Error during Admin login test.', e.message);
        process.exit(1);
    }

    console.log('\n🎉 ALL SECURITY CHECKS PASSED.');
}

verify();
