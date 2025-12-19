const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  department_id: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Service", ServiceSchema);
