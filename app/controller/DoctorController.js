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
    // let doctorid = requests.doctorid ? parseInt(requests.doctorid) : null;
  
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
     

    const { rows: DoctorsData, count: totalRecords } =
      await Doctors.findAndCountAll({
        where: whereClause,
        order: [["id", "DESC"]],
        limit,
        offset,
        
      });
   

    return success(res, " Doctors list fetched successfully", {
     DoctorsData,
      pagination: {
        totalRecords,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    console.error("Error in listDoctor:", error);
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

    const whereClause = {
      isdeleted: 0,
    };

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
 
   

    const { rows: tokenRows, count: totalRecords } =
      await PatientToken.findAndCountAll({
        where: whereClause,
        include: [
      {
        model: Doctors,
        as: "doctor",
        attributes: ["id", "doctorname", "roomname"],
        required: false,
      },
    ],
        order: [["id", "DESC"]],
        limit: limit,
        offset: offset,
      });

    return success(res, "Tokens fetched successfully", {
      tokens: tokenRows,
      pagination: {
        totalRecords,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    console.error("Error in listDoctorwiseTokens:", error);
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
      email: "required|email",
      password: "required"
    });

    if (await v.fails()) {  
      return failedValidation(res, v);
    }

    const USERNAME = process.env.LOGIN_USER;
    const PASSWORD = process.env.LOGIN_PASSWORD;

    if (request.email !== USERNAME || request.password !== PASSWORD) {
      return failed(res, "Invalid email or password");
    }

    // const token = jwt.sign(
    //   {
    //     email: request.email,
    //     role: "doctor"
    //   },
    //   jwtConfig.secret,
    //   { expiresIn: "24h" }
    // );

    return success(res, "Doctor logged in successfully", {
    
      user: {
        email: request.email,
        role: "doctor"
      }
    });
  } catch (error) {
    console.error("Error in doctorLogin:", error);
    return failed(res, error.message);
  }
};