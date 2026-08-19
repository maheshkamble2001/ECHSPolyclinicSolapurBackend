const doctorController=require("../../app/controller/DoctorController");
const express = require('express');
const router = express.Router();
const auth = require('../../app/middleware/adminAuth');

router.get("/listDoctors", doctorController.listDoctors);
router.get("/listDoctorswithoutpagination", doctorController.listDoctorswithoutpagination);

router.get("/listDoctorwiseTokens", doctorController.listDoctorwiseTokens);

router.post("/doctorLogin", doctorController.doctorLogin);
module.exports = router;