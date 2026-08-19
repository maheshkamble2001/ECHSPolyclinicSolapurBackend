const axios = require('axios');
const APIKEY = process.env.OTP_API_KEY
const SenderId = process.env.OTP_SENDER_ID
const TemplateId = process.env.OTP_TEMPLATE_ID
const CountryCode = "+91"
module.exports = {
    sendOTP:  (mobile, otp) => {
        console.log("mobile", mobile)
        //let url = `https://2factor.in/API/V1/${APIKEY}/SMS/${CountryCode}${mobile}/${otp}/${TemplateId}`
        //let OTPMessage = `Dear user, ${otp} is your one time password (OTP). Please enter OTP to proceed.`
        let url = `https://2factor.in/API/R1/?module=TRANS_SMS&apikey=${APIKEY}&to=${CountryCode}${mobile}&from=SRIASS&templatename=SRIASS&var1=${otp}&peid=1201159679253335362&ctid=1207161606347828248`
        axios.get(url)
            .then(function (response) {
                // Handle the response data
                console.log(response.data);
                return true;
            })
            .catch(function (error) {
                // Handle the error
                console.log(error);
                return false;

            });

    },
    verifyOTP: async(mobile, otp) => {
        let url = `https://2factor.in/API/V1/${APIKEY}/SMS/VERIFY3/${mobile}/${otp}`
        axios.get(url)
            .then(function (response) {
                // Handle the response data
                console.log(response.data);
                return true;

            })
            .catch(function (error) {
                // Handle the error
                console.log(error);
                return false;

            });
    }
}