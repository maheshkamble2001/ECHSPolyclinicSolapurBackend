
const moment = require('moment-timezone');

module.exports = {
    hasAccess: (userId, modeleName) => {
        return true;
    },

    base64Encode: (request) => {
        var res = Buffer.from(request).toString('base64');

        return res;
    },

    base64Decode: (request) => {
        var res = Buffer.from(request, 'base64').toString('ascii')

        return res;
    },


    getEndOfDay(dateString) {
        // Parse input in "YYYY-MM-DD"
        const [year, month, day] = dateString.split('-');
        const date = new Date(`${year}-${month}-${day}T23:59:59`);

        // Format using moment
        return moment(date).format('YYYY-MM-DD HH:mm:ss');
    },

    getStartOfDay(dateString) {
        // Parse input in "YYYY-MM-DD"
        const [year, month, day] = dateString.split('-');
        const date = new Date(`${year}-${month}-${day}T00:00:00`);

        // Format using moment
        return moment(date).format('YYYY-MM-DD HH:mm:ss');
    }



}