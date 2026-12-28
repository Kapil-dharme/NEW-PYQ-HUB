const mongoose = require("mongoose");

const paperSchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true
  },
  branch: {
    type: String,
    required: true,
    lowercase: true
  },
  subject: {
    type: String,
    required: true,
    lowercase: true
  },
  examtype: {
    type: String,
    required: true,
    lowercase: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  publicId: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  paperyear: {
    type: Number,
    required: true
  }
});

paperSchema.index({ year: 1, branch: 1, subject: 1, examtype: 1 });

paperSchema.index({ year: 1, branch: 1 });


module.exports = mongoose.model("NewPaper", paperSchema);
