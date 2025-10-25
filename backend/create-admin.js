const { execSync } = require('child_process');

// Create admin user directly in database
const createAdminUser = () => {
  try {
    const bcrypt = require('bcrypt');
    const password = 'admin123';
    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = `
      INSERT INTO user (email, password, firstName, lastName, role, isActive, createdAt, updatedAt) 
      VALUES ('admin@example.com', '${hashedPassword}', 'Admin', 'User', 'admin', true, NOW(), NOW())
      ON DUPLICATE KEY UPDATE role = 'admin';
    `;

    console.log('Admin user created/updated:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    console.log('Role: admin');
    console.log('\nSQL to run in your MySQL database:');
    console.log(sql);
  } catch (error) {
    console.error('Error creating admin user:', error.message);
  }
};

createAdminUser();
