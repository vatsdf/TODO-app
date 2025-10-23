const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors()); // Enable CORS for all routes

// Initialize SQLite database
const db = new sqlite3.Database('/home/kali/vol7/backend/database.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.serialize(() => {
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE,
                password TEXT,
                twofa_secret TEXT
            )`, (err) => {
                if (err) {
                    console.error('Error creating users table:', err.message);
                } else {
                    console.log('Users table created or already exists.');
                }
            });

            db.run(`ALTER TABLE users ADD COLUMN failed_2fa_attempts INTEGER DEFAULT 0`, (err) => {
                if (err && !err.message.includes('duplicate column name')) {
                    console.error('Error adding failed_2fa_attempts column:', err.message);
                }
            });

            db.run(`ALTER TABLE users ADD COLUMN lockout_until INTEGER`, (err) => {
                if (err && !err.message.includes('duplicate column name')) {
                    console.error('Error adding lockout_until column:', err.message);
                }
            });

            db.run(`ALTER TABLE users ADD COLUMN twofa_enabled INTEGER DEFAULT 1`, (err) => {
                if (err && !err.message.includes('duplicate column name')) {
                    console.error('Error adding twofa_enabled column:', err.message);
                }
            });

            db.run(`ALTER TABLE users ADD COLUMN twofa_verified INTEGER DEFAULT 0`, (err) => {
                if (err && !err.message.includes('duplicate column name')) {
                    console.error('Error adding twofa_verified column:', err.message);
                }
            });

            // Start the server after the database is ready
            app.listen(port, () => {
                console.log(`Backend server listening at http://localhost:${port}`);
            });
        });
    }
});

// Signup endpoint
app.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const twofa_secret = speakeasy.generateSecret({ length: 20 }).base32;

        db.run('INSERT INTO users (username, password, twofa_secret) VALUES (?, ?, ?)', [username, hashedPassword, twofa_secret], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(409).json({ message: 'Username already exists.' });
                }
                console.error('Error inserting user:', err.message);
                return res.status(500).json({ message: 'Error signing up user.' });
            }
            res.status(201).json({ message: 'User registered successfully. Please set up 2FA.', twofa_secret: twofa_secret });
        });
    } catch (error) {
        console.error('Error during signup:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
});

// Login endpoint
app.post('/login', async (req, res) => {
    console.log('--- LOGIN ENDPOINT HIT ---');
    const { username, password, twofa_token } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
        if (err) {
            console.error('Error fetching user:', err.message);
            return res.status(500).json({ message: 'Internal server error.' });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        if (user.lockout_until && user.lockout_until > Date.now()) {
            const unlockTime = new Date(user.lockout_until);
            const remainingMs = user.lockout_until - Date.now();
            const remainingHours = Math.ceil(remainingMs / (1000 * 60 * 60));
            return res.status(403).json({
                message: `This account is locked for approximately ${remainingHours} more hours.`,
                unlockTime: unlockTime.toLocaleString(),
                locked: true
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        if (user.twofa_secret && !user.twofa_verified) {
            return res.status(403).json({ message: '2FA setup not complete.' });
        }

        if (user.twofa_secret && user.twofa_enabled) {
            if (!twofa_token) {
                return res.status(403).json({ message: '2FA token required.' });
            }

            const delta = speakeasy.totp.verifyDelta({
                secret: user.twofa_secret,
                encoding: 'base32',
                token: twofa_token,
                window: 2
            });

            if (delta === null) {
                const newAttemptCount = (user.failed_2fa_attempts || 0) + 1;
                if (newAttemptCount >= 5) {
                    const lockoutDuration = 24 * 60 * 60 * 1000;
                    const lockoutUntil = Date.now() + lockoutDuration;
                    db.run('UPDATE users SET failed_2fa_attempts = 0, lockout_until = ? WHERE id = ?', [lockoutUntil, user.id]);
                    const unlockTime = new Date(lockoutUntil);
                    return res.status(403).json({
                        message: 'Account locked for 24 hours due to too many failed login attempts.',
                        unlockTime: unlockTime.toLocaleString(),
                        locked: true
                    });
                } else {
                    db.run('UPDATE users SET failed_2fa_attempts = ? WHERE id = ?', [newAttemptCount, user.id]);
                    return res.status(403).json({ message: 'Invalid 2FA token.' });
                }
            } else {
                db.run('UPDATE users SET failed_2fa_attempts = 0, lockout_until = null WHERE id = ?', [user.id]);
            }
        }

        res.status(200).json({ message: 'Login successful.', username: user.username });
    });
});

// 2FA Setup endpoint (for initial setup)
app.get('/2fa/setup/:username', (req, res) => {
    const { username } = req.params;

    db.get('SELECT twofa_secret FROM users WHERE username = ?', [username], (err, user) => {
        if (err) {
            console.error('Error fetching user for 2FA setup:', err.message);
            return res.status(500).json({ message: 'Internal server error.' });
        }
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        const secret = user.twofa_secret;
        const otpauth_url = speakeasy.otpauthURL({
            secret: secret,
            label: `TodoApp (${username})`,
            issuer: 'Gemini Todo App',
            encoding: 'base32'
        });

        qrcode.toDataURL(otpauth_url, (err, data_url) => {
            if (err) {
                console.error('Error generating QR code:', err);
                return res.status(500).json({ message: 'Error generating QR code.' });
            }
            res.status(200).json({ secret: secret, qrcode_url: data_url });
        });
    });
});

// 2FA Reset endpoint (generates a new secret and QR code)
app.post('/2fa/setup/:username', (req, res) => {
    const { username } = req.params;
    const new_twofa_secret = speakeasy.generateSecret({ length: 20 }).base32;

    db.run('UPDATE users SET twofa_secret = ?, twofa_verified = 0 WHERE username = ?', [new_twofa_secret, username], function (err) {
        if (err) {
            console.error('Error updating 2FA secret:', err.message);
            return res.status(500).json({ message: 'Error resetting 2FA.' });
        }

        const otpauth_url = speakeasy.otpauthURL({
            secret: new_twofa_secret,
            label: `TodoApp (${username})`,
            issuer: 'Gemini Todo App',
            encoding: 'base32'
        });

        qrcode.toDataURL(otpauth_url, (err, data_url) => {
            if (err) {
                console.error('Error generating QR code:', err);
                return res.status(500).json({ message: 'Error generating QR code.' });
            }
            res.status(200).json({ secret: new_twofa_secret, qrcode_url: data_url });
        });
    });
});

// 2FA Verification endpoint
app.post('/2fa/verify', (req, res) => {
    const { username, twofa_token } = req.body;

    if (!username || !twofa_token) {
        return res.status(400).json({ message: 'Username and 2FA token are required.' });
    }

    db.get('SELECT twofa_secret FROM users WHERE username = ?', [username], (err, user) => {
        if (err) {
            console.error('Error fetching user for 2FA verification:', err.message);
            return res.status(500).json({ message: 'Internal server error.' });
        }
        if (!user || !user.twofa_secret) {
            return res.status(404).json({ message: 'User not found or 2FA not set up.' });
        }

        const verified = speakeasy.totp.verify({
            secret: user.twofa_secret,
            encoding: 'base32',
            token: twofa_token,
            window: 1
        });

        if (verified) {
            db.run('UPDATE users SET twofa_verified = 1 WHERE username = ?', [username]);
            res.status(200).json({ message: '2FA token verified successfully.' });
        } else {
            res.status(403).json({ message: 'Invalid 2FA token.' });
        }
    });
});

// 2FA Toggle endpoint
app.post('/2fa/toggle', (req, res) => {
    const { username, status } = req.body;

    if (!username || status === undefined) {
        return res.status(400).json({ message: 'Username and status are required.' });
    }

    db.run('UPDATE users SET twofa_enabled = ? WHERE username = ?', [status === true ? 1 : 0, username], function (err) {
        if (err) {
            console.error('Error toggling 2FA status:', err.message);
            return res.status(500).json({ message: 'Error toggling 2FA status.' });
        }
        res.status(200).json({ message: `2FA has been ${status ? 'enabled' : 'disabled'}.` });
    });
});

// 2FA Status endpoint
app.get('/2fa/status/:username', (req, res) => {
    const { username } = req.params;

    db.get('SELECT twofa_enabled FROM users WHERE username = ?', [username], (err, user) => {
        if (err) {
            console.error('Error fetching 2FA status:', err.message);
            return res.status(500).json({ message: 'Internal server error.' });
        }
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }
        res.status(200).json({ enabled: user.twofa_enabled === 1 });
    });
});



