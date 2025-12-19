const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user_name: String,
  user_phone: String,
  user_address: String,
  serviceId: [mongoose.Schema.Types.ObjectId], // مصفوفة الخدمات
  order_date: { type: Date, default: Date.now },
  status: { type: String, default: "جديد" }
});

module.exports = mongoose.model("Order", OrderSchema);
