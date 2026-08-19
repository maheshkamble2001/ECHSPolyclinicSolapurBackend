let User = require('../../../../models').tbl_adminusers;
let UserType = require('../../../../models').tbl_usertypes;
let State = require('../../../../models').tbl_states;
let ClientMembers = require("../../../../models").tbl_clientmembers;
const Clients = require("../../../../models").tbl_clients;

const {
  Op,
  literal,
} = require("sequelize");


const jwt = require('../../../../utils/jwt.util');
let {
  dump
} = require('../../../helper/logs');
let {
  success,
  failed,
  failedValidation
} = require('../../../helper/response');
const jwtConfig = require('../../../../config/jwt.config');
const {
  Validator
} = require('node-input-validator');
const {
  decrypter, passwordEncrypter, dotNetPasswordEncrypt, dotNetPasswordDecrypt,
  loginpasswordEncryptor
} = require('../../../helper/crypto');
const {
  mail
} = require('../../../helper/mail');
const admin = require('../../../helper/adminAuth');
const {
  fn,
  col
} = require('../../../../models').sequelize
const axios = require("axios");
const { Sequelize } = require('../../../../models');
const { Mobile } = require('aws-sdk');

exports.createUser = async (req, res) => {
    try {

        const request = await decrypter(req.body);

        if (!request) {
            return failed(res, "Internal server error");
        }

        // ==========================================
        // VALIDATION
        // ==========================================

        const v = new Validator(request, {
            firstname: "required",
            lastname: "required",
            usertypeid: "required|integer",
        });

        if (await v.fails()) {
            return failedValidation(res, v);
        }

        // ==========================================
        // CLIENT VALIDATION
        // ONLY FOR USERTYPE 6
        // ==========================================

        if (Number(request.usertypeid) === 6) {

            if (!request.clientid) {
                return failed(
                    res,
                    "Client is required for client member"
                );
            }

            const client = await Clients.findByPk(request.clientid);

            if (!client) {
                return failed(res, "Client not found");
            }
        }

        // ==========================================
        // EMAIL DUPLICATE CHECK
        // ==========================================

        if (request.email) {

            const duplicateEmail = await User.findOne({
                where: {
                    EmailID: request.email,
                    IsDeleted: false,
                },
            });

            if (duplicateEmail) {
                return failed(res, "Email already exists");
            }
        }

        // ==========================================
        // MOBILE DUPLICATE CHECK
        // ==========================================

        if (request.mobile) {

            const duplicateMobile = await User.findOne({
                where: {
                    Mobile: request.mobile,
                    IsDeleted: false,
                },
            });

            if (duplicateMobile) {
                return failed(res, "Mobile number already exists");
            }
        }

        // ==========================================
        // PROFILE IMAGE
        // ==========================================

        let profileimage = null;

        if (
            Number(request.usertypeid) === 6 &&
            req.files?.profileimage
        ) {
            const file = req.files.profileimage;
            const fileName =
                `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
            const newPath = path.join("uploads/", fileName);
            await file.mv(newPath);
            profileimage = `uploads/${fileName}`;
        }

        // ==========================================
        // GET STATE
        // ==========================================

        let stateName = null;

        if (request.stateid) {

            const findState = await State.findOne({
                where: {
                    StateID: request.stateid,
                    IsDeleted: false,
                },
            });

            if (findState) {
                stateName = findState.StateName;
            }
        }

        // ==========================================
        // CREATE USER FIRST
        // ==========================================

        const data = await User.create({
            UserTypeID: request.usertypeid,
            FirstName: request.firstname,
            LastName: request.lastname,
            EmailID: request.email || null,
            Mobile: request.mobile || null,
            StateID: request.stateid || null,
            City: request.city || null,
            Address: request.address || null,
            ClientID: request.clientid || null,

            Password: "Wj7VoVOy/+7ytLNAvim/Yw==",

            Status: true,
            IsDeleted: false,
            AddedOn: new Date(),
        });

        // ==========================================
        // CREATE CLIENT MEMBER
        // ONLY FOR USERTYPE 6
        // ==========================================
        let ClientMember = null;
        if (Number(request.usertypeid) === 6) {

            const reqData = {
                clientid: request.clientid,

                // If you have userid field in ClientMembers
                userid: data.UserID,

                firstname: request.firstname,
                lastname: request.lastname,
                middlename: request.middlename || null,

                profileimage: profileimage,

                designation: request.designation || null,
                department: request.department || null,

                email: request.email || null,
                mobile: request.mobile || null,

                address: request.address || null,
                city: request.city || null,
                state: stateName,

                status: request.status ?? 1,
                isdeleted: false,
                addedon: new Date(),
            };
            ClientMember = await ClientMembers.create(reqData);
        }

        // ==========================================
        // RESPONSE
        // ==========================================

        return success(
            res,
            Number(request.usertypeid) === 6
                ? "User and client member created successfully"
                : "User created successfully",
            // {
            //     user: data,
            //     clientmember: ClientMember
            // }
        );

    } catch (error) {
        console.error("createUser error:", error)
        return failed(res, error.message);
    }
};

exports.editUser = async (req, res) => {
    try {

        const request = await decrypter(req.body);

        if (!request) {
            return failed(res, "Internal server error");
        }

        // ==========================================
        // VALIDATION
        // ==========================================

        const v = new Validator(request, {
            userid: "required",
            firstname: "required",
            lastname: "required",
            usertypeid: "required|integer",
        });

        if (await v.fails()) {
            return failedValidation(res, v);
        }

        // ==========================================
        // FIND USER
        // ==========================================

        const user = await User.findOne({
            where: {
                UserID: request.userid,
                IsDeleted: false,
            },
        });

        if (!user) {
            return failed(res, "User not found");
        }

        // ==========================================
        // EMAIL DUPLICATE CHECK
        // EXCLUDE CURRENT USER
        // ==========================================

        if (request.email) {

            const duplicateEmail = await User.findOne({
                where: {
                    EmailID: request.email,
                    IsDeleted: false,
                    UserID: {
                        [Op.ne]: request.userid,
                    },
                },
            });

            if (duplicateEmail) {
                return failed(res, "Email already exists");
            }
        }

        // ==========================================
        // MOBILE DUPLICATE CHECK
        // EXCLUDE CURRENT USER
        // ==========================================

        if (request.mobile) {

            const duplicateMobile = await User.findOne({
                where: {
                    Mobile: request.mobile,
                    IsDeleted: false,
                    UserID: {
                        [Op.ne]: request.userid,
                    },
                },
            });

            if (duplicateMobile) {
                return failed(res, "Mobile number already exists");
            }
        }

        // ==========================================
        // CLIENT VALIDATION
        // ONLY FOR USERTYPE 6
        // ==========================================

        if (Number(request.usertypeid) === 6) {

            if (!request.clientid) {
                return failed(
                    res,
                    "Client is required for client member"
                );
            }

            const client = await Clients.findByPk(
                request.clientid
            );

            if (!client) {
                return failed(res, "Client not found");
            }
        }

        // ==========================================
        // PROFILE IMAGE
        // ==========================================

        let profileimage = null;
        if (req.files?.profileimage) {
            const file = req.files.profileimage;
            const fileName =
                `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
            const newPath = path.join(
                "uploads/",
                fileName
            );
            await file.mv(newPath);
            profileimage = `uploads/${fileName}`;
        }

        // ==========================================
        // UPDATE USER
        // ==========================================

        const updateData = {
            UserTypeID: request.usertypeid,
            FirstName: request.firstname,
            LastName: request.lastname,
            EmailID: request.email || null,
            Mobile: request.mobile || null,
            StateID: request.stateid || null,
            ClientID: request.clientid || null,
            City: request.city || null,
            Address: request.address || null,
        };

        await User.update(
            updateData,
            {
                where: {
                    UserID: request.userid,
                },
            }
        );

        // ==========================================
        // CLIENT MEMBER
        // ==========================================

        if (Number(request.usertypeid) === 6) {
            /*
             * Your ClientMembers table doesn't have userid.
             * Therefore find member using OLD email OR OLD mobile.
             */

            const memberConditions = [];

            if (user.EmailID) {
                memberConditions.push({
                    email: user.EmailID
                });
            }

            if (user.Mobile) {
                memberConditions.push({
                    mobile: user.Mobile
                });
            }

            let member = null;

            if (memberConditions.length > 0) {
                member = await ClientMembers.findOne({
                    where: {
                        clientid: user.ClientID,
                        isdeleted: false,
                        [Op.or]: memberConditions
                    },
                });
            }

            // ==========================================
            // UPDATE EXISTING CLIENT MEMBER
            // ==========================================

            if (member) {
                const memberData = {
                    clientid: request.clientid,
                    firstname: request.firstname,
                    lastname: request.lastname,
                    middlename: request.middlename || null,
                    designation: request.designation || null,
                    department: request.department || null,
                    email: request.email || null,
                    mobile: request.mobile || null,
                    address: request.address || null,
                    city: request.city || null,
                    state: request.state || null,
                    status: request.status ?? 1,
                };

                // Update image only when new image uploaded
                if (profileimage) {
                    memberData.profileimage = profileimage;
                }

                await ClientMembers.update(
                    memberData,
                    {
                        where: {
                            memberid: member.memberid,
                        },
                    }
                );

            } else {
                // ==========================================
                // CREATE CLIENT MEMBER IF NOT FOUND
                // ==========================================
                const memberData = {
                    clientid: request.clientid,
                    firstname: request.firstname,
                    lastname: request.lastname,
                    middlename: request.middlename || null,
                    profileimage: profileimage || null,
                    designation: request.designation || null,
                    department: request.department || null,
                    email: request.email || null,
                    mobile: request.mobile || null,
                    address: request.address || null,
                    city: request.city || null,
                    state: request.state || null,
                    status: request.status ?? 1,
                    isdeleted: 0,
                    addedon: new Date(),
                };

                await ClientMembers.create(memberData);
            }
        } else {
            // ==========================================
            // USER TYPE CHANGED FROM CLIENT MEMBER
            // ==========================================

            const memberConditions = [];

            if (user.EmailID) {
                memberConditions.push({
                    email: user.EmailID
                });
            }

            if (user.Mobile) {
                memberConditions.push({
                    mobile: user.Mobile
                });
            }

            if (memberConditions.length > 0) {

                await ClientMembers.update(
                    {
                        isdeleted: true,
                    },
                    {
                        where: {
                            clientid: user.ClientID,
                            isdeleted: false,
                            [Op.or]: memberConditions
                        },
                    }
                );
            }
        }

        // ==========================================
        // SUCCESS
        // ==========================================

        return success(
            res,
            "User updated successfully"
        );

    } catch (error) {
        console.error("editUser error:", error);
        return failed(
            res,
            error.message
        );
    }
};


exports.deleteUser = async (req, res) => {
    try {

        const request = await decrypter(req.body);
        if (!request) {
            return failed(res, "Internal server error");
        }

        // ==========================================
        // VALIDATION
        // ==========================================

        const v = new Validator(request, {
            userid: "required",
        });

        if (await v.fails()) {
            return failedValidation(res, v);
        }

        // ==========================================
        // FIND USER
        // ==========================================

        const user = await User.findOne({
            where: {
                UserID: request.userid,
                IsDeleted: false,
            },
        });

        if (!user) {
            return failed(res, "User not found");
        }

        // ==========================================
        // IF CLIENT MEMBER
        // FIND CLIENT MEMBER
        // ==========================================

        if (Number(user.UserTypeID) === 6) {
            const memberConditions = [];
            if (user.EmailID) {
                memberConditions.push({
                    email: user.EmailID,
                });
            }
            if (user.Mobile) {
                memberConditions.push({
                    mobile: user.Mobile,
                });
            }
            if (memberConditions.length > 0) {

                const member = await ClientMembers.findOne({
                    where: {
                        clientid: user.ClientID,
                        isdeleted: false,
                        [Op.or]: memberConditions,
                    },
                });

                // ==========================================
                // DELETE CLIENT MEMBER
                // ==========================================

                if (member) {

                    await ClientMembers.update(
                        {
                            isdeleted: true,
                        },
                        {
                            where: {
                                memberid: member.memberid,
                            },
                        }
                    );
                }
            }
        }

        // ==========================================
        // DELETE USER
        // ==========================================

        await User.update(
            {
                IsDeleted: true,
                Status: false,
            },
            {
                where: {
                    UserID: request.userid,
                },
            }
        );
        return success(
            res,
            "User deleted successfully."
        );

    } catch (error) {
        console.error("deleteUser error:", error);
        return failed(
            res,
            error.message
        );
    }
};

exports.statusUser = async (req, res) => {
  try {
    const request = await decrypter(req.body);
    if (!request) return failed(res, "Internal server error");

    const v = new Validator(request, {
      userid: 'required|integer'
    });
    if (await v.fails()) return failedValidation(res, v);

    const user = await User.findOne({
      where: { UserID: request.userid, IsDeleted: false }
    });
    if (!user) return failed(res, "User not found");

    const newStatus = !user.Status;

    await User.update({ Status: newStatus }, { where: { UserID: request.userid } });

    return success(res, "User status updated successfully");
  } catch (error) {
    console.error("statusUser error:", error);
    return failed(res, error.message);
  }
};
exports.getUserDetails = async (req, res) => {
  try {
    let request = {};
    request = await decrypter(req.query);
    if (request == false) {
      return failed(res, "Internal server error");
    }

    const v = new Validator(request, {
      userid: 'required|integer'
    });
    if (await v.fails()) return failedValidation(res, v);

    const user = await User.findOne({
      where: {
        UserID: request.userid,
        IsDeleted: false
      },
      include: [
        {
          model: State,
          as: 'State',
          attributes: ['StateID', 'StateName'],
          required: false
        },
        {
          model: UserType,
          as: 'usersType',
          attributes: ['UserType'],
          required: false
        }
      ]
    });

    if (!user) return failed(res, "User not found");

    // 🔥 Direct Role field (same as listUsers)
    const u = user.toJSON();
    const formattedUser = {
      ...u,
      Role: u.usersType?.UserType || null,
      usersType: undefined
    };

    return success(res, "User details fetched successfully", {
      user: formattedUser
    });

  } catch (error) {
    console.error("getUserDetails error:", error);
    return failed(res, error.message);
  }
};

exports.listUsers = async (req, res) => {
  try {
    let request = await decrypter(req.query);
    if (request === false) {
      return failed(res, "Internal server error");
    }

    let pageSize = request.limit ? parseInt(request.limit) : 10;
    let page = request.page ? parseInt(request.page) : 1;
    let offset = pageSize * (page - 1);
    let search = request.search ? request.search.trim() : "";

    // ✅ Base condition
    let whereCondition = { IsDeleted: false };

    // ✅ Search only valid fields
    if (search) {
      page = 1;
      offset = 0;
      whereCondition = {
        IsDeleted: false,
        [Op.or]: [
          { FirstName: { [Op.substring]: search } },
          { LastName: { [Op.substring]: search } },
          { UserName: { [Op.substring]: search } },
          { EmailID: { [Op.substring]: search } },
          { Mobile: { [Op.substring]: search } },
          { '$usersType.UserType$': { [Op.substring]: search } } // Role search
        ]
      };
    }

    const users = await User.findAndCountAll({
      where: whereCondition,
      order: [['UserID', 'DESC']],
      limit: pageSize,
      offset,
      attributes: [
        'UserID',
        'FirstName',
        'LastName',
        'UserName',
        'EmailID',
        'Mobile',
        'UserTypeID',
        'Status',
        'AddedOn'
      ],
      include: [
        {
          model: UserType,
          as: 'usersType',
          attributes: ['UserType'],
          required: false
        },
        {
          model: State,
          as: 'State',
          attributes: ['StateID', 'StateName'],
          required: false
        }
      ]
    });

    // ✅ Flatten role field
    const formattedUsers = users.rows.map((user) => {
      const u = user.toJSON();
      return {
        UserID: u.UserID,
        FirstName: u.FirstName,
        LastName: u.LastName,
        UserName: u.UserName,
        EmailID: u.EmailID,
        Mobile: u.Mobile,
        StateID: u.StateID,
        StateName: u.State?.StateName || null,
        City: u.City,
        Address: u.Address,
        UserTypeID: u.UserTypeID,
        Role: u.usersType?.UserType || null,
        Status: u.Status,
        AddedOn: u.AddedOn
      };
    });

    return success(res, "Users fetched successfully", {
      users: formattedUsers,
      total: users.count,
      page,
      limit: pageSize
    });

  } catch (error) {
    console.error("Error in listUsers:", error);
    return failed(res, error.message);
  }
};


exports.listStates = async (req, res) => {
  try {
    const requests = await decrypter(req.query);
    if (!requests) return failed(res, "Internal server error");

    const states = await State.findAll({
      where: { IsDeleted: 0 },
      order: [['StateName', 'ASC']],
      attributes: ['StateID', 'StateName']
    });

    return success(res, "States fetched successfully", states);
  } catch (error) {
    console.log("listStates error:", error);
    return failed(res, error.message);
  }
};

exports.usersDropdown = async (req, res) => {
  try {
    const requests = await decrypter(req.query);
    if (!requests) return failed(res, "Internal server error");

    const users = await User.findAll({
      where: { IsDeleted: 0, Status: 1, UserID: { [Op.ne]: 1 } },
      order: [['FirstName', 'ASC']],
      attributes: ['UserID', 'FirstName', 'LastName']
    });

    return success(res, "Users fetched successfully", users);
  } catch (error) {
    console.log("usersDropdown error:", error);
    return failed(res, error.message);
  }
};
