const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user.model');
const Role = require('./models/role.model');

mongoose.connect('mongodb://localhost:27017/meanstack', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    // Ensure 'Admin' role exists
    let adminRole = await Role.findOne({ name: 'Admin' });
    if (!adminRole) {
      adminRole = new Role({
        name: 'Admin',
        description: 'Administrator',
        permissions: [],
        level: 1,
        isSystemRole: true,
        isActive: true
      });
      await adminRole.save();
      console.log('Admin role created:', adminRole);
    }
    const hashedPassword = await bcrypt.hash('Hey@1260', 10);
    // Remove existing test user if exists
    await User.deleteOne({ email: 'sk@gmail.com' });
    const user = new User({
      name: 's k',
      email: 'sk@gmail.com',
      age: 30,
      password: hashedPassword,
      organizationId: new mongoose.Types.ObjectId(),
      roleId: adminRole._id,
      profile: {
        firstName: 'S',
        lastName: 'K',
        avatar: '',
        phone: '1234567890',
        title: 'Developer',
        department: 'Engineering',
        location: 'Remote',
        bio: 'Seed user for testing.'
      },
      preferences: {
        theme: 'light',
        language: 'en',
        timezone: 'UTC',
        notifications: {
          email: true,
          push: true,
          slack: false
        }
      },
      isActive: true,
      isEmailVerified: false,
      lastLogin: null,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    await user.save();
    console.log('User seeded:', user);
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Seed error:', err);
    mongoose.disconnect();
  });