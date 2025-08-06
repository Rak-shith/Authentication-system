const db = require('./db');
const bcrypt = require('bcryptjs');

async function seedUsers() {
  const users = [
    { email: 'john@example.com', password: 'john123' },
    { email: 'jane@example.com', password: 'jane123' },
    { email: 'demo@example.com', password: 'demo123' }
  ];

  await db.promise().query('DELETE FROM users');

  for (let user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await db.promise().query(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [user.email, hashedPassword]
    );
  }

  console.log('✅ Users inserted with correct hashed passwords');
  process.exit();
}

seedUsers();
