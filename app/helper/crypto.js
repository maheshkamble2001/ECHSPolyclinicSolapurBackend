const CryptoJS = require('crypto-js');
const crypto = require('crypto');
const algorithm = 'aes-256-cbc';
const inputEncoding = 'utf8';
const outputEncoding = 'hex';
const { dump } = require("../helper/logs");
const iv = crypto.randomBytes(16);
const axios = require("axios");

module.exports = {
    encrypter: (data) => {
        if (process.env.ENCRYPTION == 'true') {
            var ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), process.env.ENCRYPTION_SECRET).toString();
            return ciphertext;
        } else {
            return data;
        }
    },

    decrypter: async (data) => {
        try {
            if (process.env.ENCRYPTION == 'true') {
                if (data.reqData) {                   
                    var string = data.reqData;
                    var a = string.replace(/ /g, '+');
                    
                    var bytes = CryptoJS.AES.decrypt(a, process.env.ENCRYPTION_SECRET);
                    var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                    if (decryptedData) {
                        return decryptedData;
                    } else {
                        return false;
                    }
                } else if(data) {
                    var string = data;
                    var a = string.replace(/ /g, '+');
                    
                    var bytes = CryptoJS.AES.decrypt(a, process.env.ENCRYPTION_SECRET);
                    var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                    if (decryptedData) {
                        return decryptedData;
                    } else {
                        return false;
                    }
                } else {
                    return false;
                }
            } else {
                return data;
            }
        } catch (error) {
            dump("error", error);
        }
    },

    ///////////Password Encryption //////////////
    passwordEncrypter: (data, status = 200, message = 'test') => {
        // if (process.env.ENCRYPTION == 'true') {
        //     var ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), process.env.PASSWORD_SECRET).toString();
        //     return ciphertext;
        // } else {
        //     return data;
        // } 
        let key = "12345678123456781234567812345678";
        const cipher = crypto.createCipheriv(algorithm, key, iv);
        const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
        console.log({
            iv: iv.toString('hex'),
            content: encrypted.toString('base64')
        })
        // return {
        //     iv: iv.toString('hex'),
        //     content: encrypted.toString('hex')
        // };
    },
    ///////////Password Decryption //////////////
    passwordDecrypter: (data) => {
        if (process.env.ENCRYPTION == 'true') {
            var bytes = CryptoJS.AES.decrypt(data, process.env.PASSWORD_SECRET);
            var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
            return decryptedData;
        } else {
            return data;
        }
    },

    dotNetPasswordEncrypt : async (data) => {
        let res = await axios.post(`http://srbilling.shubhraviraj.in/bapi/account/encrypt-string`, {
            Requesttext:data
        }, {
            headers: {
                API_KEY: process.env.SK_CLIENT1
            }
        })
        return res.data.Resultstring
    },

    dotNetPasswordDecrypt: async (data) => {
        let res = await axios.post(`http://srbilling.shubhraviraj.in/bapi/account/decrypt-string`, {
            Requesttext:data
        }, {
            headers: {
                API_KEY: process.env.SK_CLIENT1
            }
        })
        return res.data.Resultstring
    },

    iciciencrypter: (data, key) => {
        let encryptedBase64 = "";
        try {
            // Convert key and data to byte arrays
            const keyBytes = Buffer.from(key, 'utf8');
            const dataBytes = Buffer.from(data, 'utf8');

            // Create AES encryption algorithm with ECB mode
            const algorithm = 'aes-128-ecb'; // Note: AES-128-ECB as per provided key length
            const cipher = crypto.createCipheriv(algorithm, keyBytes, null);

            // Perform encryption
            let encryptedBytes = cipher.update(dataBytes);
            encryptedBytes = Buffer.concat([encryptedBytes, cipher.final()]);

            // Convert encrypted data to Base64 string
            encryptedBase64 = encryptedBytes.toString('base64');
        } catch (error) {
            encryptedBase64 = error.message;
        }

        return encryptedBase64;
    },

    icicidecrypter: (data, key) => {
        let decryptedData = "";
        try {
            // Convert key to byte array
            const keyBytes = Buffer.from(key, 'utf8');

            // Convert Base64 encoded encrypted data to byte array
            const encryptedBytes = Buffer.from(data, 'base64');

            // Create AES decryption algorithm with ECB mode
            const algorithm = 'aes-128-ecb'; // Note: AES-128-ECB as per provided key length
            const decipher = crypto.createDecipheriv(algorithm, keyBytes, null);

            // Perform decryption
            let decryptedBytes = decipher.update(encryptedBytes);
            decryptedBytes = Buffer.concat([decryptedBytes, decipher.final()]);

            // Convert decrypted bytes to UTF-8 string
            decryptedData = decryptedBytes.toString('utf8');
        } catch (error) {
            decryptedData = error.message;
        }

        return decryptedData;
    },

    icicisha512signature: (data) => {
        let sha512signature = "";
        try {
            sha512signature = crypto.createHash('sha512').update(data).digest('hex');
        } catch (error) {
            sha512signature = error.message;
        }

        return sha512signature;
    },

    apexencrypter: (data) => {
        if (process.env.ENCRYPTION == 'true') {
            var ciphertext = CryptoJS.AES.encrypt(JSON.stringify(data), process.env.APEX_ENCRYPTION_SECRET).toString();
            return ciphertext;
        } else {
            return data;
        }
    },

    apexdecrypter: async (data) => {
        try {
            if (process.env.ENCRYPTION == 'true') {
                if (data.reqData) {                   
                    var string = data.reqData;
                    var a = string.replace(/ /g, '+');
                    
                    var bytes = CryptoJS.AES.decrypt(a, process.env.APEX_ENCRYPTION_SECRET);
                    var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                    if (decryptedData) {
                        return decryptedData;
                    } else {
                        return false;
                    }
                } else if(data) {
                    var string = data;
                    var a = string.replace(/ /g, '+');
                    
                    var bytes = CryptoJS.AES.decrypt(a, process.env.APEX_ENCRYPTION_SECRET);
                    var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
                    if (decryptedData) {
                        return decryptedData;
                    } else {
                        return false;
                    }
                } else {
                    return false;
                }
            } else {
                return data;
            }
        } catch (error) {
            dump("error", error);
        }
    },
    loginpasswordEncryptor: async (clearText) => {
        const EncryptionKey = "MAKV2SPBNI99212";

        const salt = Buffer.from([
            0x49, 0x76, 0x61, 0x6e, 0x20, 0x4d, 0x65,
            0x64, 0x76, 0x65, 0x64, 0x65, 0x76
        ]);

        const keyIV = crypto.pbkdf2Sync(
            EncryptionKey,
            salt,
            1000,
            48,            // 32 bytes key + 16 bytes IV
            "sha1"
        );

        const key = keyIV.slice(0, 32);
        const iv = keyIV.slice(32, 48);

        const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);

        let encrypted = cipher.update(clearText, "utf16le", "base64");
        encrypted += cipher.final("base64");

        return encrypted;
    },
    loginpasswordDecryptor: async (cipherText) => {
        const EncryptionKey = "MAKV2SPBNI99212";

        cipherText = cipherText.replace(/ /g, "+");

        const salt = Buffer.from([
            0x49, 0x76, 0x61, 0x6e, 0x20, 0x4d, 0x65,
            0x64, 0x76, 0x65, 0x64, 0x65, 0x76
        ]);

        const keyIV = crypto.pbkdf2Sync(
            EncryptionKey,
            salt,
            1000,
            48,
            "sha1"
        );

        const key = keyIV.slice(0, 32);
        const iv = keyIV.slice(32, 48);

        const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);

        let decrypted = decipher.update(cipherText, "base64", "utf16le");
        decrypted += decipher.final("utf16le");

        return decrypted;
    }
}