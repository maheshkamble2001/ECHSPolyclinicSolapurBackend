const Doctors = require("../../models").tbl_doctors;
const PatientToken = require("../../models").tbl_patienttokens;

let { dump } = require("../helper/logs");
let { success, failed, failedValidation } = require("../helper/response");

const { Validator } = require("node-input-validator");
const path = require("path");
const { decrypter } = require("../helper/crypto");
const BASE_URL = process.env.BASE_URL;
const jwt = require("jsonwebtoken");
const jwtConfig = require("../../config/jwt.config");
const { Op, Sequelize } = require("sequelize");

exports.listDoctors = async function (req, res) {
  try {
    let requests = await decrypter(req.query);

    if (!requests) {
      return failed(res, "Internal server error");
    }
   
    let search = requests.search?.trim() || "";
    let page = parseInt(requests.page) || 1;
    let limit = parseInt(requests.limit) || 10;
    let offset = (page - 1) * limit;
    let doctorid = requests.doctorid ? parseInt(requests.doctorid) : null;
  
    const whereClause = {};
     if (doctorid) {
      whereClause.id = doctorid;
    }
    if (search != "") {
      whereClause[Op.or] = [
        {
          doctorname: {
            [Op.substring]: search,
          },
        },
        {
          roomname: {
            [Op.substring]: search,
          },
        },
         

      ];
    }
     

    const { rows: DoctorsData, count: totalRecords } =
      await Doctors.findAndCountAll({
        where: whereClause,
        order: [["addedon", "DESC"],
      ["id","DESC"]],
        // limit,
        // offset,
        
      });
   

    return success(res, " Doctors list fetched successfully", {
     DoctorsData,
      pagination: {
        totalRecords,
        currentPage: page,
        // limit,
      },
    });
  } catch (error) {
    console.error("Error in listDoctor:", error);
    return failed(res, error.message);
  }
};

exports.getDoctorById = async function (req, res) {
  try {
    let requests = await decrypter(req.query);

    if (!requests) {
      return failed(res, "Internal server error");
    }

    let doctorid = requests.doctorid ? parseInt(requests.doctorid) : null;

    if (!doctorid) {
      return failed(res, "Doctor ID is required");
    }

    const doctor = await Doctors.findOne({
      where: {
        id: doctorid,
      },
      attributes: ["id", "doctorid", "doctorname", "roomname", "addedon"],
    });

    if (!doctor) {
      return failed(res, "Doctor not found");
    }

    return success(res, "Doctor details fetched successfully", doctor);
  } catch (error) {
    console.error("Error in getDoctorById:", error);
    return failed(res, error.message);
  }
};

exports.listDoctorswithoutpagination= async function (req, res) {
  try {
    let requests = await decrypter(req.query);

    if (!requests) {
      return failed(res, "Internal server error");
    }

    let search = requests.search?.trim() || "";
    
    
    const whereClause = {};


   
    if (search != "") {
      whereClause[Op.or] = [
        {
          doctorname: {
            [Op.substring]: search,
          },
        },
        {
          roomname: {  
            [Op.substring]: search,
          },
        },
      ];
    }
     
    
    const doctorList = await Doctors.findAll({
      where: whereClause,
      order: [["id", "DESC"]],
    });

    return success(res, "Doctors list fetched successfully", {
      Doctors: doctorList,
      total: doctorList.length,  
    });
  } catch (error) {
    console.error("Error in listDoctor:", error);
    return failed(res, error.message);
  }
};





exports.doctorLogin = async function (req, res) {
  try {
    const request = await decrypter(req.body);
    if (!request) {
      return failed(res, "Internal server error");
    }

    const v = new Validator(request, {
      email: "required",
      password: "required"
    });

    if (await v.fails()) {  
      return failedValidation(res, v);
    }

    const USERNAME = process.env.LOGIN_USER;
    const PASSWORD = process.env.LOGIN_PASSWORD;

    if (request.email !== USERNAME || request.password !== PASSWORD) {
      return failed(res, "Invalid username or password");
    }

    const token = jwt.sign(
      {
        email: request.email,
        role: "doctor"
      },
      jwtConfig.secret,
      { expiresIn: "7d" }
    );

    return success(res, "Doctor logged in successfully", {
    
      user: {
        email: request.email,
        role: "doctor"
      },
       token: token
    });
  } catch (error) {
    console.error("Error in doctorLogin:", error);
    return failed(res, error.message);
  }
};