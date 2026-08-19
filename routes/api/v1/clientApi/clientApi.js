var express = require('express');
var router = express.Router();
var AesEncryptionController = require("../../../../app/controller/v1/clientApi/AesEncryptionController");


// AES encryption decryption
router.post("/aes-encryption", AesEncryptionController.encryption);
router.post("/aes-decryption", AesEncryptionController.decryption);

module.exports = router;