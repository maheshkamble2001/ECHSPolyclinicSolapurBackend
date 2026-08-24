const Doctors = require("../../models").tbl_doctors;
const PatientToken = require("../../models").tbl_patienttokens;

let { dump } = require("../helper/logs");
let { success, failed, failedValidation } = require("../helper/response");

const { Validator } = require("node-input-validator");
const path = require("path");
const { decrypter } = require("../helper/crypto");
const BASE_URL = process.env.BASE_URL;
const jwt1 = require("jsonwebtoken");
const { Op, Sequelize } = require("sequelize");
exports.createPatientToken = async function (req, res) {
  try {
    let requests = await decrypter(req.body);
    if (!requests) {
      return failed(res, "Internal server error");
    }

    const v = new Validator(requests, {
      doctorid: "required",
      tokenno: "required",
    });

    const matched = await v.check();
    if (!matched) {
      return failedValidation(res, v);
    }
    
    // ✅ Check 1: Duplicate token for same doctor (active)
    const existingToken = await PatientToken.findOne({
      where: {
        doctorid: requests.doctorid,
        tokenno: requests.tokenno,
        isdeleted: 0,
      },
    });

    if (existingToken) {
      return failed(res, "This token number already exists for this doctor");
    }

        const doctorExists = await Doctors.findOne({
      where: { id: requests.doctorid },
    });

    if (!doctorExists) {
      return failed(res, "Doctor not found");
    }

    // Delete old token for this doctor (soft delete)
    await PatientToken.update(
      { isdeleted: 1 },
      {
        where: {
          doctorid: requests.doctorid,
          isdeleted: 0,
        },
      }
    );

    // Create new token
    const reqData = {
      doctorid: requests.doctorid,
      tokenno: requests.tokenno,
    };

    const data = await PatientToken.create(reqData);

    const createdToken = await PatientToken.findOne({
      where: { id: data.id },
      include: [
        {
          model: Doctors,
          as: "doctor",
          attributes: ["id", "doctorname", "roomname"],
        },
      ],
    });

    return success(res, "Patient token created successfully", createdToken);
  } catch (error) {
    console.error("Error in createPatientToken:", error);
    return failed(res, error.message);
  }
};








exports.listDoctorwiseTokens = async function (req, res) {
  try {
    let requests = await decrypter(req.query);

    if (!requests) {
      return failed(res, "Internal server error");
    }

    let search = requests.search?.trim() || "";
    let page = parseInt(requests.page) || 1;
    let limit = parseInt(requests.limit) || 10;
    let offset = (page - 1) * limit;

    // Get today's date range
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const whereClause = {
      isdeleted: 0,
      addedon: {
        [Op.between]: [startOfDay, endOfDay]
      }
    };

    // Add search condition
    if (search != "") {
      whereClause[Op.or] = [
        {
          tokenno: {
            [Op.substring]: search,
          },
        },
        {
          '$doctor.doctorname$': {
            [Op.substring]: search,
          },
        },
      ];
    }

    // Get all tokens for today (without pagination)
    const tokenRows = await PatientToken.findAll({
      where: whereClause,
      include: [
        {
          model: Doctors,
          as: "doctor",
          attributes: ["id", "doctorname", "roomname"],
          required: false,
        },
      ],
      order: [
        ["doctorid", "ASC"],
        ["addedon", "DESC"],
        ["id", "DESC"]
      ],
    });

    // Keep only latest token per doctor
    const latestTokensMap = new Map();
    tokenRows.forEach(token => {
      const doctorId = token.doctorid;
      if (!latestTokensMap.has(doctorId)) {
        latestTokensMap.set(doctorId, token);
      }
    });

    const latestTokens = Array.from(latestTokensMap.values());

    return success(res, "Tokens fetched successfully", {
      tokens: latestTokens,
      total: latestTokens.length,
    });
  } catch (error) {
    console.error("Error in listDoctorwiseTokens:", error);
    return failed(res, error.message);
  }
};




exports.getDoctorLatestToken = async function (req, res) {
  try {
    let requests = await decrypter(req.query);

    if (!requests) {
      return failed(res, "Internal server error");
    }

    let doctorid = requests.doctorid ? parseInt(requests.doctorid) : null;

    if (!doctorid) {
      return failed(res, "Doctor ID is required");
    }

    // Get today's date range
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Find latest token for this doctor with doctor details
    const latestToken = await PatientToken.findOne({
      where: {
        doctorid: doctorid,
        isdeleted: 0,
        addedon: {
          [Op.between]: [startOfDay, endOfDay]
        }
      },
      order: [
        ["addedon", "DESC"],
        ["id", "DESC"]
      ],
      include: [
        {
          model: Doctors,
          as: "doctor",
          attributes: ["id", "doctorname", "roomname"],
        },
      ],
    });

    if (!latestToken) {
      // Check if doctor exists
      const doctor = await Doctors.findOne({
        where: { id: doctorid },
        attributes: ["id", "doctorname", "roomname"],
      });

      if (!doctor) {
        return failed(res, "Doctor not found");
      }

      return success(res, "No token found for today", {
        doctor: doctor,
        latestToken: null,
      });
    }

    return success(res, "Doctor latest token fetched successfully", latestToken);
  } catch (error) {
    console.error("Error in getDoctorLatestToken:", error);
    return failed(res, error.message);
  }
};