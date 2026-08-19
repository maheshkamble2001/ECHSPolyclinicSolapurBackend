require("dotenv").config();
const nodemailer = require("nodemailer");
const USER = process.env.MAIL_USER || "pravin.d@econsignsoft.com";
const PASSWORD = process.env.MAIL_PASSWORD || "EconSign##2075";

// Zoho SMTP configuration
const transporter = nodemailer.createTransport({
    host: "smtp.zoho.com",
    port: 465,
    secure: true,
    auth: {
        user: USER,
        pass: PASSWORD,
    },
});

/**
 * Send Mail
 */
const mail = async (req) => {
    try {
        const mailOptions = {
            from: USER,
            to: req.email ? req.email : USER,
            subject: req.subject ? req.subject : "Test Subject",
            text: req.text ? req.text : "Test Body",
            html: req.html ? req.html : "",
        };

        console.log("Mail Options:", mailOptions);

        const info = await transporter.sendMail(mailOptions);

        console.log("Mail sent successfully:", info.messageId);

        return true;

    } catch (error) {
        console.error("Mail sending failed:", error);

        return false;
    }
};


/**
 * Help Mail
 */
const helpMail = async (req) => {
    try {
        const mailOptions = {
            from: USER,
            to: req.email ? req.email : USER,
            subject: req.subject ? req.subject : "Test Subject",
            text: req.text ? req.text : "Test Body",
            html: req.html ? req.html : "",
        };

        console.log("Help Mail Options:", mailOptions);

        const info = await transporter.sendMail(mailOptions);

        console.log("Help mail sent successfully:", info.messageId);

        return true;

    } catch (error) {
        console.error("Help mail sending failed:", error);

        return false;
    }
};



module.exports = {
    mail,
    helpMail
};