const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// POST طلب جديد
router.post("/", async (req, res) => {
  try {
    const { user_name, user_phone, user_address, serviceId } = req.body;
    const order = new Order({
      user_name,
      user_phone,
      user_address,
      serviceId: Array.isArray(serviceId) ? serviceId : [serviceId],
      order_date: new Date(),
      status: "جديد"
    });
    await order.save();
    res.send("تم استلام الطلب بنجاح!");
  } catch (err) {
    console.error(err);
    res.status(500).send("حصل خطأ في الطلب");
  }
});

module.exports = router;


