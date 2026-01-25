
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '30s', target: 20 }, // Ramp up to 20 users
        { duration: '1m', target: 20 },  // Stay at 20 users
        { duration: '10s', target: 0 },  // Ramp down
    ],
    thresholds: {
        http_req_duration: ['p(95)<200'], // 95% of requests should be below 200ms
    },
};

const BASE_URL = 'http://localhost:13001/api';

export default function () {
    // 1. Login/Register Simulation
    const username = `k6user_${__VU}_${Date.now()}`;
    const password = 'Password123!';

    const payload = JSON.stringify({
        username: username,
        email: `${username}@example.com`,
        password: password,
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // Register
    let res = http.post(`${BASE_URL}/register`, payload, params);
    check(res, {
        'register status is 200': (r) => r.status === 200 || r.status === 201,
    });

    // Login
    const loginPayload = JSON.stringify({ username, password });
    res = http.post(`${BASE_URL}/login`, loginPayload, params);

    check(res, {
        'login status is 200': (r) => r.status === 200,
        'token received': (r) => r.json('token') !== '',
    });

    const token = res.json('token');
    const authParams = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    };

    // 2. Fetch Game Data (High frequency read)
    // Assuming endpoint exists or using general player endpoints
    // This simulates loading the game library
    res = http.get(`${BASE_URL}/player/games`, authParams);
    // Note: Adjust endpoint if needed based on actual API
    // Using a known endpoint from home.tsx: /player/games/recent or /player/games/recommended

    http.get(`${BASE_URL}/player/games/recent`, authParams);
    http.get(`${BASE_URL}/player/games/recommended`, authParams);

    sleep(1);
}
