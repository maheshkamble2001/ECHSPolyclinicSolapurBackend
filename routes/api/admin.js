const doctorController=require("../../app/controller/DoctorController");
const patientController=require("../../app/controller/PatientController");
const express = require('express');
const router = express.Router();
const auth = require('../../app/middleware/adminAuth');

router.get("/listDoctors", doctorController.listDoctors);
router.get("/get-doctor-by-id",doctorController.getDoctorById);
router.get("/listDoctorswithoutpagination", doctorController.listDoctorswithoutpagination);
router.post("/doctorLogin", doctorController.doctorLogin);


router.post("/create-patient-token",patientController.createPatientToken);
router.get("/listDoctorwiseTokens", patientController.listDoctorwiseTokens);
router.get("/get-doctor-latest-token",patientController.getDoctorLatestToken);


module.exports = router;