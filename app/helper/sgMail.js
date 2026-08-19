const sgMail = require('@sendgrid/mail');
exports.sendSgMail = async function (data) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        let msg;
        if (data.cc) {
            msg = {
                to: data.to,
                cc: data.cc,
                nickname: data.subject,
                from: {
                    "email": "psirtestseries@shubhraranjan.com",
                    "name": "Shubhra Ranjan"
                },
                templateId: data.templateId,
                dynamicTemplateData: data.sgMailDynamicKey
            };
        } else {
            msg = {
                to: data.to,
                nickname: data.subject,
                from: {
                    "email": "psirtestseries@shubhraranjan.com",
                    "name": "Shubhra Ranjan"
                },
                templateId: data.templateId,
                dynamicTemplateData: data.sgMailDynamicKey
            };
        }


        var m = await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        // dump("error", error)
    }
};
exports.sendSgMail1 = async function (helpData, email) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: "admin@shubhraranjan.com",
            from: {
                email: "info@shubhraranjan.com",
            },
            subject: helpData.Subject,
            html: `
                Dear Admin,<br><br>
                ${helpData.Description}<br><br>
                <b>Student Course:</b> ${helpData.course}<br><br>
                <b>Student Email:</b> ${helpData.EmailID}<br><br>
                <b>Student Name:</b> ${helpData.StudentName}<br><br>
                Thanks & Regards,<br>
                ${helpData.StudentName}
            `
        };

        await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        // dump("error", error)
    }
};
exports.sendSupportEmail = async function (helpData, email) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: "support@shubhraranjan.com",
            from: {
                email: "info@shubhraranjan.com",
            },
            subject: helpData.Subject,
            html: `
                Dear Admin,<br><br>
                ${helpData.Description}<br><br>
                <b>Student Course:</b> ${helpData.course}<br><br>
                <b>Student Email:</b> ${helpData.EmailID}<br><br>
                <b>Student Name:</b> ${helpData.StudentName}<br><br>
                Thanks & Regards,<br>
                ${helpData.StudentName}
            `
        };

        await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        // dump("error", error)
    }
};
exports.sendSgMail2 = async function (data) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        let msg;
        msg = {
            to: data.to,
            cc: data.cc,
            nickname: data.subject,
            from: {
                "email": data.studentemail,
                "name": "Shubhra Ranjan"
            },
            templateId: data.templateId,
            dynamicTemplateData: data.sgMailDynamicKey
        };



        var m = await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        if (error.response) {
            console.error('Error details:', error.response.body.errors);
        }
        // dump("error", error)
    }
};

exports.sendWelcomeEmail = async function (EmailData, toemail) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: toemail,
            from: {
                email: "info@shubhraranjan.com",
            },
            subject: EmailData.Subject,
            html: `
                ${EmailData.EmailBody}
            `
        };

        await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        // dump("error", error)
    }
};
exports.sendSgMailforKYCUpdation = async function (comments, email) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: email,
            from: {
                email: "admin@shubhraranjan.com",
            },
            subject: "KYC Update Request - Action Required",
            html: `
                <div style="font-family: Arial, sans-serif; color: #333;">

                    <h3 style="color: black;">Update KYC</h3>
                    <p>Dear Student,</p>

                    <p>As per the ongoing data verification process, we found that profile data entered in our system is not as it is expected.</p>
                    <p>Following discrepancies are found and needs to be corrected to avoid the uninterrupted service</p>
                    <ul style="background-color: #f9f9f9; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                        ${comments.map(comment => `<li>${comment}</li>`).join('')}
                    </ul>

                    <p>Kindly login to Shubhra Ranjan website and do the needful. After login to ShubhraRanjan website, website will direct you to profile page where student needs to complete the details.</p>

                    <p>Website: <a href="https://www.ShubhraRanjan.com" target="_blank">https://www.ShubhraRanjan.com</a></p>

                    <p>Thanks & Regards,<br>
                    Shubhra Ranjan Team</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforKYCUpdatedSuccessfully = async function (mailData, kycmails) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: kycmails,
            from: {
                email: mailData.studentemail,
            },
            subject: "KYC Updated Successfully",
            html: `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h3 style="color: black; margin-bottom: 20px;">KYC Updated Successfully</h3>

                <p>Dear Sir,</p>
                <p>The following student has successfully updated their KYC information. Please review and verify the details below:</p>

                <h4 style="margin-top: 20px;">Student Details:</h4>
                <ul style="list-style: none; padding-left: 0;">
                    <li><strong>Student Name:</strong> <span style="color: #3A69B0;">${mailData.studentfname} ${mailData.studentlname}</span></li>
                    <li><strong>Student Email ID:</strong> <span style="color: #3A69B0;">${mailData.studentemail}</span></li>
                    <li><strong>Student Mobile:</strong> <span style="color: #3A69B0;">${mailData.studentmobile}</span></li>
                </ul>

                <p style="margin-top: 20px;">Thanks & Regards,<br>
                <strong>Shubhra Ranjan Team</strong></p>
            </div>
        `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforMentorBookedAppointment = async function (studentmail, mentoremail, slotname, slotdate) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: [mentoremail, 'admin@shubhraranjan.com'],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Your Mentorship Session is Successfully Booked!",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.4; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f0f0f091; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                    <h2 style="text-align: center; color: #3A69B0; font-size: 24px;">Mentorship Appointment Confirmation</h2>
                    <p style="font-size: 16px;">Dear Student,</p>
                    <p style="font-size: 16px;">We are delighted to inform you that you have successfully booked a one-to-one mentorship session with our mentor.</p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">Your Appointment Details:</h3>
                    <p style="font-size: 16px;">Appointment Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Appointment Time: <strong>${slotname}</strong></p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">For Online Meeting:</h3>
                    <p style="font-size: 16px;">You will be able to see the link to join the Zoom meeting on your dashboard 5 minutes before the scheduled time. Follow the steps below:</p>
                    <ul style="font-size: 16px;">
                        <li>Go to <a href="https://shubhraranjan.com" style="color: #2980b9; text-decoration: none;">shubhraranjan.com</a> and log in with your registered mobile number and OTP.</li>
                        <li>After login, click on "Lectures" and select "Mentorship Course".</li>
                        <li>Click on the profile icon at the top right corner (or menu) and select "Upcoming Appointments".</li>
                        <li>Once you navigate to the "Upcoming Appointments" section, select your slot date and then choose the desired time slot. The "Join Meeting" button will be available. Click it to join the meeting at your scheduled time.</li>
                    </ul>

                    <h3 style="color: #DD5D59; font-size: 17px;">For Offline Meeting:</h3>
                    <p style="font-size: 16px;">The meeting will be held at:</p>
                    <p style="font-size: 16px; font-weight: bold;">12-B, Bada Bazar Marg, Old Rajinder Nagar, Delhi 110060</p>
                    <p style="font-size: 16px;">Appointment Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Appointment Time: <strong>${slotname}</strong></p>

                    <p style="font-size: 16px;">If you have any queries, feel free to call us at <a href="tel:9810212719" style="color: #2980b9; text-decoration: none;">9810212719</a> or email us at <a href="mailto:admin@shubhraranjan.com" style="color: #2980b9; text-decoration: none;">admin@shubhraranjan.com</a>.</p>

                    <p style="font-size: 16px;">Thanks,<br>Shubhra Ranjan Mentorship Team.</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforMentorBookedAppointment = async function (studentmail, mentoremail, slotname, slotdate) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: [mentoremail, 'admin@shubhraranjan.com'],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Your Mentorship Session is Successfully Booked!",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.4; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f0f0f091; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                    <h2 style="text-align: center; color: #3A69B0; font-size: 24px;">Mentorship Appointment Confirmation</h2>
                    <p style="font-size: 16px;">Dear Student,</p>
                    <p style="font-size: 16px;">We are delighted to inform you that you have successfully booked a one-to-one mentorship session with our mentor.</p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">Your Appointment Details:</h3>
                    <p style="font-size: 16px;">Appointment Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Appointment Time: <strong>${slotname}</strong></p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">For Online Meeting:</h3>
                    <p style="font-size: 16px;">You will be able to see the link to join the Zoom meeting on your dashboard 5 minutes before the scheduled time. Follow the steps below:</p>
                    <ul style="font-size: 16px;">
                        <li>Go to <a href="https://shubhraranjan.com" style="color: #2980b9; text-decoration: none;">shubhraranjan.com</a> and log in with your registered mobile number and OTP.</li>
                        <li>After login, click on "Lectures" and select "Mentorship Course".</li>
                        <li>Click on the profile icon at the top right corner (or menu) and select "Upcoming Appointments".</li>
                        <li>Once you navigate to the "Upcoming Appointments" section, select your slot date and then choose the desired time slot. The "Join Meeting" button will be available. Click it to join the meeting at your scheduled time.</li>
                    </ul>

                    <h3 style="color: #DD5D59; font-size: 17px;">For Offline Meeting:</h3>
                    <p style="font-size: 16px;">The meeting will be held at:</p>
                    <p style="font-size: 16px; font-weight: bold;">12-B, Bada Bazar Marg, Old Rajinder Nagar, Delhi 110060</p>
                    <p style="font-size: 16px;">Appointment Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Appointment Time: <strong>${slotname}</strong></p>

                    <p style="font-size: 16px;">If you have any queries, feel free to call us at <a href="tel:9810212719" style="color: #2980b9; text-decoration: none;">9810212719</a> or email us at <a href="mailto:admin@shubhraranjan.com" style="color: #2980b9; text-decoration: none;">admin@shubhraranjan.com</a>.</p>

                    <p style="font-size: 16px;">Thanks,<br>Shubhra Ranjan Mentorship Team.</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforMentorBookedAppointmentOnline = async function (studentmail, mentoremail, slotname, slotdate, mentorname, coursetitle) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: [mentoremail, 'admin@shubhraranjan.com'],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Your Mentorship Session is Successfully Booked!",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.4; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f0f0f091; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                    <h2 style="text-align: center; color: #3A69B0; font-size: 24px;">Mentorship Appointment Confirmation</h2>
                    <p style="font-size: 16px;">Dear Student,</p>
                    <p style="font-size: 16px;">We are delighted to inform you that you have successfully booked a one-to-one mentorship session with our mentor.</p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">Your Online meeting details are as follow:</h3>
                    <p style="font-size: 16px;">Course Name: <strong>${coursetitle}</strong></p>
                    <p style="font-size: 16px;">Meeting Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Meeting Time: <strong>${slotname}</strong></p>
                    <p style="font-size: 16px;">Mentor Name: <strong>${mentorname}</strong></p>
                    <p style="font-size: 16px;">Meeting Mode: <strong>Online</strong></p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">For Online Meeting:</h3>
                    <p style="font-size: 16px;">You will be able to see the link to join the Zoom meeting on your dashboard 5 minutes before the scheduled time. Follow the steps below:</p>
                    <ul style="font-size: 16px;">
                        <li>Go to <a href="https://shubhraranjan.com" style="color: #2980b9; text-decoration: none;">shubhraranjan.com</a> and log in with your registered mobile number and OTP.</li>
                        <li>After login, click on "Lectures" and select "Mentorship Course".</li>
                        <li>Click on the profile icon at the top right corner (or menu) and select "Upcoming Appointments".</li>
                        <li>Once you navigate to the "Upcoming Appointments" section, select your slot date and then choose the desired time slot. The "Join Meeting" button will be available. Click it to join the meeting at your scheduled time.</li>
                    </ul>

                    <p style="font-size: 16px;">If you have any queries, feel free to call us at <a href="tel:9810212719" style="color: #2980b9; text-decoration: none;">9810212719</a> or email us at <a href="mailto:admin@shubhraranjan.com" style="color: #2980b9; text-decoration: none;">admin@shubhraranjan.com</a>.</p>

                    <p style="font-size: 16px;">Thanks,<br>Shubhra Ranjan Mentorship Team.</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};

exports.sendSgMailforMentorBookedAppointmentOffline = async function (studentmail, mentoremail, slotname, slotdate, mentorname, coursetitle) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: [mentoremail, 'admin@shubhraranjan.com'],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Your Mentorship Session is Successfully Booked!",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.4; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f0f0f091; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                    <h2 style="text-align: center; color: #3A69B0; font-size: 24px;">Mentorship Appointment Confirmation</h2>
                    <p style="font-size: 16px;">Dear Student,</p>
                    <p style="font-size: 16px;">We are delighted to inform you that you have successfully booked a one-to-one mentorship session with our mentor.</p>
                    
                    <h3 style="color: #DD5D59; font-size: 17px;">Your Appointment Details:</h3>
                    <p style="font-size: 16px;">Course Name: <strong>${coursetitle}</strong></p>
                    <p style="font-size: 16px;">Meeting Date: <strong>${slotdate}</strong></p>
                    <p style="font-size: 16px;">Meeting Time: <strong>${slotname}</strong></p>
                    <p style="font-size: 16px;">Mentor Name: <strong>${mentorname}</strong></p>
                    

                    <p style="font-size: 16px;">If you have any queries, feel free to call us at <a href="tel:9810212719" style="color: #2980b9; text-decoration: none;">9810212719</a> or email us at <a href="mailto:admin@shubhraranjan.com" style="color: #2980b9; text-decoration: none;">admin@shubhraranjan.com</a>.</p>

                    <p style="font-size: 16px;">Thanks,<br>Shubhra Ranjan Mentorship Team.</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforMentorMeetingLink = async function (studentemail, meetinglink) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentemail,
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Mentorship Meeting Link",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.6; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f9f9f9; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);">
                <h2 style="text-align: center; color: #e74c3c; font-size: 26px; margin-bottom: 20px;">Mentorship Meeting Details</h2>
                <p style="font-size: 16px; margin-bottom: 10px;">Dear Student,</p>
                <p style="font-size: 16px; margin-bottom: 10px;">Your online meeting details are as follows:</p>
                <p style="font-size: 16px; font-weight: bold; background: #ecf0f1; padding: 10px; border-radius: 5px; margin: 20px 0;">Meeting Link: 
                    <a href="${meetinglink}" target="_blank" style="color: #2980b9; text-decoration: none;">${meetinglink}</a>
                </p>
                <p style="font-size: 16px;">Thanks,<br><strong>Shubhra Ranjan Mentorship Team</strong></p>
                </div>

            `
        };


        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforPaymentLink = async function (userEmail, paymentLink) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: userEmail,
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS Study"
            },
            subject: "Secure Payment Link",
            html: `
                <div style="font-family: 'system-ui'; line-height: 1.6; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f9f9f9; box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);">
                    <h2 style="color: #4971b2; font-size: 26px; margin-bottom: 20px; display: flex; align-items: center; justify-content: center; text-align: center;">
                        <img src="https://s3.ap-south-1.amazonaws.com/test.shubhraviraj.in/svr/1742823634399.jpeg" alt="Logo" style="height: 50px; margin-right: 10px;">
                        Payment Link Details
                    </h2>
                    <p style="font-size: 16px; margin-bottom: 10px;">Dear Student,</p>
                    <p style="font-size: 16px; margin-bottom: 10px;">Please find the secure payment link below. Click on the link to complete your payment:</p>
                    <p style="font-size: 16px; font-weight: 400; background: #ecf0f1; padding: 10px; border-radius: 5px; margin: 20px 0;">
                        <a href="https://www.shubhraranjan.com/course-payments?params=${paymentLink}" target="_blank" style="color: #2980b9; text-decoration: none;">
                            https://www.shubhraranjan.com/course-payments?params=${paymentLink}
                        </a>
                    </p>
                    <p style="font-size: 16px; font-weight: bold; margin-top: 20px;">After successful payment, please log in to the website and update your profile, If profile is not updated.<br/> 
                        Student will receive access to course only after completing the profile.</p>
                    <p style="font-size: 16px; font-weight: 400; margin-top: 5px;">Below are the steps to go to the profile section;</p>
                    <ol style="font-size: 16px; padding-left: 20px;">
                        <li>Login to <a href="https://www.shubhraranjan.com" target="_blank" style="color: #2980b9; text-decoration: none;">shubhraranjan.com</a> using your mobile number.</li>
                        <li>After login, go to your Profile and update your details.</li>
                    </ol>
                    <p style="font-size: 16px;">If you have any questions, feel free to contact us.</p>
                    <p style="font-size: 16px;">Thanks,<br><strong>Shubhra Ranjan Team</strong></p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailforRefundLink = async function (userEmail, refundLink) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: userEmail,
            cc: "delhi@shubhraranjan.com",
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS Study",

            },
            subject: "Refund Request Initiated",
            html: `
                <div style="font-family: 'system-ui', sans-serif; max-width: 600px; margin: auto; background: #f4f6f8; padding: 25px; border-radius: 8px; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1); color: #2c3e50;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <img src="https://s3.ap-south-1.amazonaws.com/test.shubhraviraj.in/svr/1742823634399.jpeg" alt="Shubhra Ranjan IAS Logo" style="height: 60px;">
                        <h2 style="color: #27496d; font-size: 24px; margin-top: 15px;">Refund Request – Action Required</h2>
                    </div>

                    <p style="font-size: 16px;">Dear Student,</p>

                    <p style="font-size: 16px; line-height: 1.5;">
                        We received your request for a refund. To proceed further, please click the button below and fill out the refund request form:
                    </p>

                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://www.shubhraranjan.com/course-payment-refund?params=${refundLink}" target="_blank" style="background-color: #2f80ed; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-size: 16px;">
                            Fill Refund Form
                        </a>
                    </div>

                    <p style="font-size: 16px;">
                        Please ensure that you provide accurate and complete information to avoid any delays in processing.
                    </p>

                    <p style="font-size: 16px;">
                        If you believe this was a mistake or have questions, feel free to reach out to our support team.
                    </p>

                    <p style="font-size: 16px; margin-top: 30px;">
                        Regards,<br>
                        <strong>Shubhra Ranjan IAS Study Team</strong>
                    </p>

                    <hr style="margin: 30px 0; border: none; border-top: 1px solid #dcdcdc;">

                    <p style="font-size: 13px; color: #7f8c8d;">
                        This is an automated message. Please do not reply to this email.
                    </p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};

exports.sendSgMailforUpgradeCourse = async function (courses, email, oldcourse) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: email,
            from: {
                email: "admin@shubhraranjan.com",
                cc: "admin@shubhraranjan.com"
            },
            subject: "Course Upgraded",
            html: `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f8; padding: 30px;">
                    <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">

                        <!-- Logo -->
                        <div style="text-align: center; margin-bottom: 20px;">
                        <img src="https://s3.ap-south-1.amazonaws.com/test.shubhraviraj.in/svr/1742823634399.jpeg" alt="Logo" style="height: 50px; margin-right: 10px;">
                        </div>


                        <p style="font-size: 16px; color: #333;">Dear Student,</p>

                        <p style="font-size: 15px; color: #333;">
                            Your course is upgraded, and access is given to the new course. 
                        </p>

                        <p style="font-size: 15px; color: #333;"><strong>Previous Course:</strong> ${oldcourse}</p>

                        <p style="font-size: 15px; color: #333;"><strong>New Upgraded Course(s):</strong></p>
                        <ul style="background-color: #ecf0f1; padding: 15px; border-radius: 5px; line-height: 1.6;">
                            ${courses.map(course => `<li style="color: #2c3e50;font-size: 15px;">${course}</li>`).join('')}
                        </ul>

                        <p style="font-size: 15px; color: #555; margin-top: 20px;">
                            Kindly Email to Admin in case of any issues.
                        </p>

                        <p style="font-size: 15px; color: #555;">
                            Regards,<br>
                            <strong>Shubhra Ranjan Team</strong>
                        </p>
                    </div>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};

exports.sendSgMailforKnoxDeviceTag = async function (StudentEMail, IMEI) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: "abhay.k@shubhraranjan.com",
            cc: "bmkawhale@gmail.com",
            from: {
                email: "admin@shubhraranjan.com",
            },
            subject: "Security Alert- Device Tag already updated but cannot login",
            html: `
                <div style="font-family: Arial, sans-serif; color: #333;">

                    <h3 style="color: black;">Device Tag Issue</h3>
                    <p>Dear Admin,</p>

                    <p>Login email id is = ${StudentEMail} and IMEI Number is = ${IMEI}</strong></p>
                   
                    <p>Device tag for this user is not matching, need to check this case.</p>                    

                    <p>Thanks & Regards,<br>
                    Shubhra Ranjan Team</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send email:", error);
    }
};
exports.sendSgMailForBankUpdateLink = async function (userEmail, updateLink, updatecomment) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: userEmail,
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS Study"
            },
            subject: "Update Your Bank Account Details – Action Required",
            html: `
                <div style="font-family: 'system-ui', sans-serif; max-width: 600px; margin: auto; background: #f4f6f8; padding: 25px; border-radius: 8px; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1); color: #2c3e50;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <img src="https://s3.ap-south-1.amazonaws.com/test.shubhraviraj.in/svr/1742823634399.jpeg" alt="Shubhra Ranjan IAS Logo" style="height: 60px;">
                        <h2 style="color: #27496d; font-size: 24px; margin-top: 15px;">Bank Account Details Update – Action Required</h2>
                    </div>

                    <p style="font-size: 16px;">Dear Student,</p>

                    <p style="font-size: 16px; line-height: 1.5;">
                        We require your updated bank account details to proceed with your transaction.  
                        Please click the button below to securely update your bank account information:
                    </p>

                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://www.shubhraranjan.com/verity-or-re-enter-student-account-details?params=${updateLink}" target="_blank" style="background-color: #27ae60; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-size: 16px;">
                            Update Bank Details
                        </a>
                    </div>

                    <p style="font-size: 16px;">
                        <strong>Message from SR Admin: </strong><br/> ${updatecomment}
                    </p>

                    <p style="font-size: 16px;">
                        Please ensure you provide accurate and complete bank details to avoid any delays in processing.
                    </p>

                    <p style="font-size: 16px;">
                        If you believe this request was sent in error or have any questions, please contact our support team.
                    </p>

                    <p style="font-size: 16px; margin-top: 30px;">
                        Regards,<br>
                        <strong>Shubhra Ranjan IAS Study Team</strong>
                    </p>

                    <hr style="margin: 30px 0; border: none; border-top: 1px solid #dcdcdc;">

                    <p style="font-size: 13px; color: #7f8c8d;">
                        This is an automated message. Please do not reply to this email.
                    </p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("Failed to send bank update email:", error);
    }
};
exports.sendSgMailforTabletOTP = async function (StudentEMail, Otp) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: StudentEMail,
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS",
            },
            subject: "Your Tablet OTP Verification Code",
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #eaeaea; border-radius: 8px; padding: 20px; background-color: #f9f9f9;">
          <h2 style="color: #333; text-align: center;">Tablet OTP Verification</h2>
          <p style="font-size: 16px; color: #555;">
            Dear Student,
          </p>
          <p style="font-size: 16px; color: #555;">
            Please use the following OTP to verify your tablet access:
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <span style="font-size: 28px; font-weight: bold; color: #2c3e50; padding: 12px 24px; border: 2px dashed #2c3e50; border-radius: 8px; background: #fff;">
              ${Otp}
            </span>
          </div>
          <p style="font-size: 16px; color: #555;">
            Regards,<br/>
            <strong>Team Shubhra Ranjan</strong>
          </p>
        </div>
      `,
        };

        await sgMail.send(msg);
        console.log("OTP email sent successfully to:", StudentEMail);
    } catch (error) {
        console.error("Failed to send OTP email:", error);
    }
};
exports.sendRefundStatusUpdateMail = async function (
    refundstatus,
    studentmail,
    coursename,
    approvalemail
) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: approvalemail,
            cc: studentmail,
            from: {
                email: "admin@shubhraranjan.com", // must be verified in SendGrid
                name: "Shubhra Ranjan IAS",
            },
            subject: "Refund Status Updated",
            html: `
      <div style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f6f9; padding: 30px;">
        <!-- Container -->
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0px 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header -->
          <div style="background-color: #eeeeee; padding: 20px; text-align: center;">
            <img src="https://admin.shubhraranjan.com/static/media/fullLogo.4eaaf291ab3da525ee10.png" 
                 alt="Shubhra Ranjan IAS Logo" 
                 style="height: 60px; display: block; margin: 0 auto;">
          </div>
          
          <!-- Body -->
          <div style="padding: 25px;">
            <h2 style="color: #040404ff; text-align: center; margin-bottom: 20px; font-size: 22px;">Refund Status Updated</h2>
            
            <p style="font-size: 15px; color: #444; margin-bottom: 15px;">
              Dear User,
            </p>
            
            <p style="font-size: 15px; color: #444; margin-bottom: 20px;">
              The refund status for the following course has been updated:
            </p>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333; width: 40%;">Course Name:</td>
                <td style="padding: 8px; color: #555;">${coursename}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 8px; font-weight: bold; color: #333;">Student Email:</td>
                <td style="padding: 8px; color: #555;">${studentmail}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #333;">Refund Status:</td>
                <td style="padding: 8px;">
                  <span style="font-weight: 600; font-size: 13px; color: #333">
                    ${refundstatus}
                  </span>
                </td>
              </tr>
            </table>

            <p style="font-size: 14px; color: #444; margin-top: 10px;">
              Regards,<br>
              <strong>Shubhra Ranjan IAS Team</strong>
            </p>
          </div>

          <!-- Footer -->
          <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} Shubhra Ranjan IAS Study. All rights reserved.
          </div>
        </div>
      </div>
      `,
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("SendGrid Error:", error);
    }
};
exports.sendRefundApprovalStatusUpdateMail = async function (
    refundstatus,
    studentmail,
    coursename,
    approvalemail,
    reason,
    bankname,
    addressincludingbranch,
    beneficiaryname,
    ifsc
) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: "abhay.k@shubhraranjan.com",
            cc: ["delhi@shubhraranjan.com", studentmail],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS",
            },
            subject: "Refund Details updated by student",
            html: `
      <div style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f7f9fb; padding: 30px;">
        
        <!-- Container -->
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header -->
          <div style="background-color: #eeeeee; padding: 20px; text-align: center;">
            <img src="https://admin.shubhraranjan.com/static/media/fullLogo.4eaaf291ab3da525ee10.png" 
                 alt="Shubhra Ranjan IAS Logo" 
                 style="height: 60px; display: block; margin: 0 auto;">
          </div>
          
          <!-- Body -->
          <div style="padding: 25px;">
            <h2 style="color: #222; text-align: center; margin-bottom: 20px; font-size: 22px;">
              Student Submitted Details
            </h2>
    
            <!-- Refund Information -->
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 25px;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; width: 40%;">Course Name:</td>
                <td style="padding: 10px; color: #555;">${coursename}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Student Email:</td>
                <td style="padding: 10px; color: #555;">${studentmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333;">Refund Status:</td>
                <td style="padding: 10px;">
                  <span style="font-weight: 600; font-size: 13px; color: #d97706;">
                    ${refundstatus}
                  </span>
                </td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Reason:</td>
                <td style="padding: 10px; color: #555;">${reason || "N/A"}</td>
              </tr>
            </table>

            <!-- Bank Details Section -->
            <h3 style="color: #222; margin-bottom: 10px; font-size: 18px; text-align: left;">
              Bank Account Details
            </h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; width: 40%;">Bank Name:</td>
                <td style="padding: 10px; color: #555;">${bankname || "N/A"}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Branch & Address:</td>
                <td style="padding: 10px; color: #555;">${addressincludingbranch || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333;">Beneficiary Name:</td>
                <td style="padding: 10px; color: #555;">${beneficiaryname || "N/A"}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">IFSC Code:</td>
                <td style="padding: 10px; color: #555;">${ifsc || "N/A"}</td>
              </tr>
            </table>

            <p style="font-size: 14px; color: #444; margin-top: 10px;">
              Please review this request and take necessary action.  
            </p>

            <p style="font-size: 14px; color: #444; margin-top: 15px;">
              Regards,<br>
              <strong>Shubhra Ranjan IAS Team</strong>
            </p>
          </div>

          <!-- Footer -->
          <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} Shubhra Ranjan IAS Study. All rights reserved.
          </div>
        </div>
      </div>
      `,
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("SendGrid Error:", error);
    }
};

exports.sendRefundStatusPaymentPendingORRejectedMail = async function (
    refundstatus,
    studentmail,
    coursename,
    approvalemail,
    comment,
    approvedamount
) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        console.log("approve amount", approvedamount);


        const subjectLine =
            refundstatus === "Payment Pending"
                ? "Refund request Approved, Payment pending"
                : "Refund Request Rejected";

        const toEmail =
            refundstatus === "Rejected"
                ? { email: studentmail }
                : { email: "accounts.delhi@shubhraranjan.com" };

        // Dynamic CC list
        const ccList = [{ email: "delhi@shubhraranjan.com" }];

        // if (refundstatus === "Payment Pending") {
        //     ccList.push({ email: "abhay.k@shubhraranjan.com" });
        // }

        const msg = {
            to: toEmail,
            cc: ccList,
            from: { email: "admin@shubhraranjan.com", name: "Shubhra Ranjan IAS" },
            subject: subjectLine,
            html: `
      <div style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f7f9fb; padding: 30px;">
        
        <!-- Container -->
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header -->
          <div style="background-color: #eeeeee; padding: 20px; text-align: center;">
            <img src="https://admin.shubhraranjan.com/static/media/fullLogo.4eaaf291ab3da525ee10.png" 
                 alt="Shubhra Ranjan IAS Logo" 
                 style="height: 60px; display: block; margin: 0 auto;">
          </div>
          
          <!-- Body -->
          <div style="padding: 25px;">
            <h2 style="color: #222; text-align: center; margin-bottom: 20px; font-size: 22px;">
            ${refundstatus === "Rejected" ? "Refund Request Rejected" : "Refund Request Approved"}
            </h2>
            
           

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; width: 40%;">Course Name:</td>
                <td style="padding: 10px; color: #555;">${coursename}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Student Email:</td>
                <td style="padding: 10px; color: #555;">${studentmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333;">Refund Status:</td>
                <td style="padding: 10px; font-weight: 600; color: ${refundstatus === "Rejected" ? "#dc2626" : "#2563eb"
                };">
                  ${refundstatus}
                </td>
              </tr>
              ${refundstatus === "Payment Pending" && approvedamount
                    ? `
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Approved Amount:</td>
                <td style="padding: 10px; color: #555;">₹${approvedamount}</td>
              </tr>
              `
                    : ""
                }
              ${comment
                    ? `
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Comment:</td>
                <td style="padding: 10px; color: #555;">${comment}</td>
              </tr>
              `
                    : ""
                }
            </table>

            ${refundstatus === "Payment Pending"
                    ? `<p style="font-size: 14px; color: #444; margin-top: 10px;">
                     Refund has been approved and is now pending payment.
                   </p>`
                    : `<p style="font-size: 14px; color: #444; margin-top: 10px;">
                     Unfortunately, your refund request was rejected. Please see the comment above for details.
                   </p>`
                }

            <p style="font-size: 14px; color: #444; margin-top: 15px;">
              Regards,<br>
              <strong>Shubhra Ranjan IAS Team</strong>
            </p>
          </div>

          <!-- Footer -->
          <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} Shubhra Ranjan IAS Study. All rights reserved.
          </div>
        </div>
      </div>
      `,
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("SendGrid Error:", error);
    }
};
exports.sendRefundStatusCompletedMail = async function (
    refundstatus,
    studentmail,
    coursename,
    approvalemail,
    comment,
    approvedamount,
    paymentmode,
    transactionid,
    refunddate
) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: ["delhi@shubhraranjan.com", "accounts.delhi@shubhraranjan.com"],
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan IAS",
            },
            subject: "Refund Request Completed",
            html: `
      <div style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f7f9fb; padding: 30px;">
        
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header -->
          <div style="background-color: #eeeeee; padding: 20px; text-align: center;">
            <img src="https://admin.shubhraranjan.com/static/media/fullLogo.4eaaf291ab3da525ee10.png" 
                 alt="Shubhra Ranjan IAS Logo" 
                 style="height: 60px; display: block; margin: 0 auto;">
          </div>
          
          <!-- Body -->
          <div style="padding: 25px;">
            <h2 style="color: #090909ff; text-align: center; margin-bottom: 20px; font-size: 22px;">
              Refund Request Completed
            </h2>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333; width: 40%;">Course Name:</td>
                <td style="padding: 10px; color: #555;">${coursename}</td>
              </tr>
              <tr style="background-color: #f9f9f9;">
                <td style="padding: 10px; font-weight: bold; color: #333;">Student Email:</td>
                <td style="padding: 10px; color: #555;">${studentmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #333;">Refund Status:</td>
                <td style="padding: 10px; font-weight: 600; color: #16a34a;">
                  ${refundstatus}
                </td>
              </tr>
              ${approvedamount
                    ? `<tr style="background-color: #f9f9f9;">
                       <td style="padding: 10px; font-weight: bold; color: #333;">Approved Amount:</td>
                       <td style="padding: 10px; color: #555;">₹${approvedamount}</td>
                     </tr>`
                    : ""
                }
              ${paymentmode
                    ? `<tr>
                       <td style="padding: 10px; font-weight: bold; color: #333;">Payment Mode:</td>
                       <td style="padding: 10px; color: #555;">${paymentmode}</td>
                     </tr>`
                    : ""
                }
              ${transactionid
                    ? `<tr style="background-color: #f9f9f9;">
                       <td style="padding: 10px; font-weight: bold; color: #333;">Transaction ID:</td>
                       <td style="padding: 10px; color: #555;">${transactionid}</td>
                     </tr>`
                    : ""
                }
              ${refunddate
                    ? `<tr>
                       <td style="padding: 10px; font-weight: bold; color: #333;">Refund Date:</td>
                       <td style="padding: 10px; color: #555;">${refunddate}</td>
                     </tr>`
                    : ""
                }
              ${comment
                    ? `<tr style="background-color: #f9f9f9;">
                       <td style="padding: 10px; font-weight: bold; color: #333;">Comment:</td>
                       <td style="padding: 10px; color: #555;">${comment}</td>
                     </tr>`
                    : ""
                }
            </table>

            <p style="font-size: 14px; color: #444; margin-top: 15px;">
              Thank you for your patience.<br>
              <strong>Shubhra Ranjan IAS Team</strong>
            </p>
          </div>

          <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} Shubhra Ranjan IAS Study. All rights reserved.
          </div>
        </div>
      </div>
      `,
        };

        await sgMail.send(msg);
    } catch (error) {
        console.log("SendGrid Error:", error);
    }
};

exports.sendSgMailforMentorCancelAppointment = async function (studentmail, memail, date, slot) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: studentmail,
            cc: memail,
            from: {
                email: "admin@shubhraranjan.com",
                name: "Shubhra Ranjan Mentorship"
            },
            subject: "Your Mentorship Session has been Cancelled",
            html: `
                <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #2c3e50; max-width: 600px; margin: auto; padding: 20px; border: 2px solid #bdc3c7; border-radius: 10px; background: #f0f0f091; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                    <h2 style="text-align: center; color: #3A69B0; font-size: 24px;">Mentorship Appointment Cancellation</h2>
                    
                    <p style="font-size: 16px;">Dear User,</p>
                    
                    <p style="font-size: 16px;">
                        Your mentorship appointment scheduled for, 
                        <strong>Date : ${date}</strong> <br/>
                         <strong>Slot: ${slot}</strong><br/>
                          <strong style="color:#3A69B0;">Student Email : ${studentmail}</strong><br/>
                           has been <span style="color: red; font-weight: bold;">cancelled</span>.
                        
                    </p>


                    <p style="font-size: 16px;">
                        If you have any queries, feel free to call us at 
                        <a href="tel:9810212719" style="color: #2980b9; text-decoration: none;">9810212719</a> 
                        or email us at 
                        <a href="mailto:admin@shubhraranjan.com" style="color: #2980b9; text-decoration: none;">admin@shubhraranjan.com</a>.
                    </p>

                    <p style="font-size: 16px;">Thanks,<br>Shubhra Ranjan Mentorship Team</p>
                </div>
            `
        };

        await sgMail.send(msg);
    } catch (error) {
        console.error("Failed to send email:", error);
    }
};
exports.sendStudentsErrorEmail = async function (studentdata, errormessage) {
    try {
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: ["parjanisangvikar0@gmail.com", "balajisr2021@gmail.com"],
            from: {
                email: "info@shubhraranjan.com",
            },
            subject: `Student Reported an Issue`,
            html: `
                <p>Dear Developer,</p>
                <p>The following student has reported an issue from their device:</p>

                <table border="1" cellpadding="6" cellspacing="0" style="border-collapse: collapse;">
                    <tr>
                        <td><strong>Student Name:</strong></td>
                        <td>${studentdata.studentname || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Email:</strong></td>
                        <td>${studentdata.studentemail || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Mobile:</strong></td>
                        <td>${studentdata.studentmobile || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Error Message:</strong></td>
                        <td style="color: #d9534f;">${errormessage || 'No error message provided'}</td>
                    </tr>
                </table>

                <p>Please look into the issue as soon as possible.</p>
                <br>
                <p>Regards,<br><strong>Shubhra Ranjan Support Team</strong></p>
            `,
        };

        await sgMail.send(msg)
    } catch (error) {
        console.log(error)
        // dump("error", error)
    }
};

















