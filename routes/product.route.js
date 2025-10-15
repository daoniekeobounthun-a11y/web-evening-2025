//ເອີ້ນໃຊ້ງານໂມດູລ express
const express = require("express");
const { getALLProducts } = require("../controllers/product.controller");

//ເອີ້ນໃຊ້ງານ ເຣົ້າເຕີ້
const router = express.Router();

//ສ້າງendpoint
router.route("/").get(getALLProducts);

// ສ້າງອອກໂມດູລທີ່ຊື່ວ່າ router
module.exports = router;

