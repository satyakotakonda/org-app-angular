const mongoose = require('mongoose');

const sprintSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sprint name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project is required']
  },
  sprintNumber: {
    type: Number,
    required: true,
    min: 1
  },
  goal: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Planning', 'Active', 'Completed', 'Cancelled'],
    default: 'Planning'
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  duration: {
    type: Number,
    min: 1,
    max: 4,
    default: 2,
    comment: 'Duration in weeks'
  },
  capacity: {
    totalPoints: {
      type: Number,
      default: 0,
      min: 0
    },
    completedPoints: {
      type: Number,
      default: 0,
      min: 0
    },
    totalHours: {
      type: Number,
      default: 0,
      min: 0
    },
    completedHours: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  teamMembers: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    capacity: {
      type: Number,
      default: 40,
      comment: 'Available hours for this sprint'
    },
    allocation: {
      type: Number,
      default: 100,
      min: 0,
      max: 100,
      comment: 'Percentage allocation to this sprint'
    }
  }],
  tasks: [{
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      comment: 'Reference to Task model (to be created)'
    },
    status: {
      type: String,
      enum: ['To Do', 'In Progress', 'In Review', 'Done', 'Blocked']
    },
    points: {
      type: Number,
      min: 0
    }
  }],
  metrics: {
    velocity: {
      type: Number,
      default: 0,
      comment: 'Story points completed'
    },
    burndownData: [{
      date: Date,
      remainingPoints: Number,
      remainingTasks: Number
    }],
    completionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  retrospective: {
    whatWentWell: [String],
    whatCanImprove: [String],
    actionItems: [{
      description: String,
      assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      status: {
        type: String,
        enum: ['Open', 'In Progress', 'Completed'],
        default: 'Open'
      }
    }],
    conductedAt: Date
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
sprintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Validate end date is after start date
sprintSchema.pre('save', function(next) {
  if (this.endDate <= this.startDate) {
    next(new Error('End date must be after start date'));
  }
  next();
});

// Calculate completion rate before saving
sprintSchema.pre('save', function(next) {
  if (this.capacity.totalPoints > 0) {
    this.metrics.completionRate = Math.round((this.capacity.completedPoints / this.capacity.totalPoints) * 100);
  }
  next();
});

// Indexes for faster queries
sprintSchema.index({ projectId: 1, sprintNumber: 1 }, { unique: true });
sprintSchema.index({ status: 1 });
sprintSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('Sprint', sprintSchema);
