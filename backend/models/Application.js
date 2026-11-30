
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    resumeLink: {
      type: String,
      trim: true
    },

    coverLetter: {
      type: String,
      trim: true
    },

    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Shortlisted', 'Rejected'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

// Prevent a student from applying to the same job twice
applicationSchema.index(
  { job: 1, student: 1 },
  { unique: true }
);

module.exports = mongoose.model('Application', applicationSchema);
