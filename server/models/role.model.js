const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Role name is required'],
    trim: true,
    unique: true,
    enum: {
      values: ['Admin', 'Manager', 'Developer', 'Tester', 'Designer', 'Product Owner', 'Scrum Master', 'Viewer'],
      message: '{VALUE} is not a valid role'
    }
  },
  description: {
    type: String,
    trim: true
  },
  permissions: [{
    resource: {
      type: String,
      required: true,
      enum: ['users', 'teams', 'projects', 'sprints', 'tasks', 'reports', 'settings', 'organization']
    },
    actions: [{
      type: String,
      enum: ['create', 'read', 'update', 'delete', 'manage']
    }]
  }],
  level: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
    default: 5
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: false
  },
  isSystemRole: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
roleSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for faster queries
roleSchema.index({ organizationId: 1, name: 1 });

module.exports = mongoose.model('Role', roleSchema);
