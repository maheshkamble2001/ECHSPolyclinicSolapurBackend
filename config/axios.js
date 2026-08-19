let axios = require("axios");

let Url = "http://srbilling.shubhraviraj.in/";

const api = axios.create({
    baseURL: Url,
    headers: {'API_KEY': '51Ln8wxFBY4E5vssUUDS1W93K71pOoc9DIoudY1no17ZClSD89'}
});

module.exports = api;