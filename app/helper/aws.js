const AWS = require("aws-sdk");
const {
    S3
} = require("@aws-sdk/client-s3");
const {
    Upload
} = require("@aws-sdk/lib-storage");
const path = require("path");
const {
    v4
} = require('uuid');
const {
    dump
} = require("./logs");
const { PDFDocument } = require('pdf-lib');
const { exec } = require("child_process");
const fs = require("fs/promises");


exports.aws = async function (file, folderName = null) {
    try {
        if (process.env.AWS == 'true') {

            // const client = new S3({
            //     accessKeyId: process.env.AWS_ACCESS_KEY,
            //     secretAccessKey: process.env.AWS_SECRET_KEY,
            //     region: process.env.AWS_BUCKET_REGION || "ap-south-1",
            // });
            // const s3 = new AWS.S3({
            //     accessKeyId: process.env.AWS_ACCESS_KEY,
            //     secretAccessKey: process.env.AWS_SECRET_KEY,
            //     region: process.env.AWS_BUCKET_REGION || "ap-south-1",
            // });

            var ext = path.extname(file.name);

            // const params = {
            //     Bucket: process.env.AWS_BUCKET_NAME,
            //     //  Key: Date.now() + ext, // File name you want to save as in S3
            //     Key: "svr/" + Date.now() + ext, // File name you want to save as in S33
            //     Body: file.data,
            // };

            // const multipartUpload = new Upload({
            //     client: new S3({
            //         accessKeyId: process.env.AWS_ACCESS_KEY,
            //         secretAccessKey: process.env.AWS_SECRET_KEY,
            //         region: process.env.AWS_BUCKET_REGION || "ap-south-1",
            //     }),
            //     params: {
            //         Bucket: process.env.AWS_BUCKET_NAME,
            //         Key: "svr/" + v4() + Date.now() + ext,
            //         Body: file.data
            //     },
            // });

            // return multipartUpload.params;
            const s3 = new AWS.S3({
                accessKeyId: folderName ? process.env.AWS_ACCESS_KEY : process.env.PUBLIC_AWS_ACCESS_KEY,
                secretAccessKey: folderName ? process.env.AWS_SECRET_KEY : process.env.PUBLIC_AWS_SECRET_KEY,
                region: process.env.AWS_BUCKET_REGION,
            });
            let extension = file.mimetype.split("/");
            let imgPath = "";

            if (folderName) {
                if (folderName.includes(".")) {
                    imgPath = folderName;
                } else {
                    imgPath = folderName + Date.now() + "." + extension[1];
                }
            } else {
                imgPath = "svr/" + Date.now() + "." + extension[1];
            }
            let params = {
                Bucket: folderName ? process.env.AWS_BUCKET_NAME : process.env.PUBLIC_AWS_BUCKET_NAME,
                Key: imgPath,
                Body: file.data,
                ContentType: file.mimetype
            };
            // if (extension == 'pdf') {
            //     params = Object.assign(params, {
            //         ContentType : "application/pdf"
            //     })
            // }
            return new Promise((resolve, reject) => {
                s3.upload(params, function (err, data) {
                    if (err) {
                        console.log("error", err);
                        return Promise.reject(err);
                    }
                    return resolve(data);
                });
            });

        } else {
            var ext = path.extname(file.name);

            let fileName = v4() + Date.now() + ext;
            var base_path = __basedir
            file.mv(base_path + "/storage/images/" + fileName);

            return {
                Key: fileName
            };
        }
        // const getObjectResult = await client.getObject({
        //     Bucket: process.env.AWS_BUCKET_NAME,
        //     Key: "svr/" + Date.now() + ext,
        //     Body: file.data
        // });
        // return new Promise((resolve, reject) => {
        //     s3.upload(params, function (err, data) {
        //         if (err) {
        //             return Promise.reject(err);
        //         }
        //         return resolve(data);
        //     });
        // }).catch((err) => {
        //     console.log(err);
        //     return Promise.reject(err);
        // });
    } catch (error) {
        dump("error", error)
    }
};

exports.PDFsignedUrl = async (pdfurl) => {
    try {
        // Configure AWS SDK
        if (pdfurl == "") {
            return pdfurl;
        }
        AWS.config.update({
            accessKeyId: process.env.AWS_ACCESS_KEY,
            secretAccessKey: process.env.AWS_SECRET_KEY,
            region: process.env.AWS_BUCKET_REGION,
        });

        // Create an S3 instance
        const s3 = new AWS.S3();

        // Set the bucket name, key (path to the object), and expiration time
        const bucketName = process.env.AWS_BUCKET_NAME
        const newUrl = pdfurl.replace(process.env.AWS_IMAGE_URL, "")
        const key = newUrl;
        const expires = 3600;


        // Generate a pre-signed URL
        const url = s3.getSignedUrl('getObject', {
            Bucket: bucketName,
            Key: key,
            Expires: expires,
            // Protocol: 'https'
        });
        return url;
    } catch (error) {
        dump(error, 'signed url error')
    }
}

exports.signedUrl = async (pdfurl) => {
    try {
        // Configure AWS SDK
        if (pdfurl == "") {
            return pdfurl;
        }
        AWS.config.update({
            accessKeyId: process.env.AWS_ACCESS_KEY,
            secretAccessKey: process.env.AWS_SECRET_KEY,
            region: process.env.AWS_BUCKET_REGION,
        });

        // Create an S3 instance
        const s3 = new AWS.S3();

        // Set the bucket name, key (path to the object), and expiration time
        const bucketName = process.env.AWS_BUCKET_NAME
        const newUrl = pdfurl.replace(process.env.AWS_IMAGE_URL, "")
        const key = newUrl;
        const expires = process.env.PDF_EXPIRY_TIME * 60; // URL expiration time in seconds

        // Generate a pre-signed URL
        const url = s3.getSignedUrl('getObject', {
            Bucket: bucketName,
            Key: key,
            Expires: expires,
            // Protocol: 'https'
        });
        return url;
    } catch (error) {
        dump(error, 'signed url error')
    }
}
exports.postalaws = async function (file, folderName = null) {
    try {
        if (process.env.AWS === "true") {
            const s3 = new AWS.S3({
                accessKeyId: folderName ? process.env.AWS_ACCESS_KEY : process.env.PUBLIC_AWS_ACCESS_KEY,
                secretAccessKey: folderName ? process.env.AWS_SECRET_KEY : process.env.PUBLIC_AWS_SECRET_KEY,
                region: process.env.AWS_BUCKET_REGION,
            });

            let imgPath = folderName ? `${folderName}${file.name}` : `svr/${file.name}`;

            let params = {
                Bucket: folderName ? process.env.AWS_BUCKET_NAME : process.env.PUBLIC_AWS_BUCKET_NAME,
                Key: imgPath,
                Body: file.data,
                ContentType: file.mimetype
            };

            return new Promise((resolve, reject) => {
                s3.upload(params, function (err, data) {
                    if (err) {
                        console.log("error", err);
                        reject(err);
                    } else {
                        resolve(data);
                    }
                });
            });

        } else {
            let ext = path.extname(file.name);
            let fileName = file.name;  // Keep the original file name
            var base_path = __basedir;
            file.mv(base_path + "/storage/images/" + fileName);

            return { Key: fileName };
        }
    } catch (error) {
        dump("error", error);
        throw error;
    }
};
exports.mobsignedUrl = async (pdfurl) => {
    try {
        // Configure AWS SDK
        if (pdfurl == "") {
            return pdfurl;
        }
        AWS.config.update({
            accessKeyId: process.env.AWS_ACCESS_KEY,
            secretAccessKey: process.env.AWS_SECRET_KEY,
            region: process.env.AWS_BUCKET_REGION,
        });

        // Create an S3 instance
        const s3 = new AWS.S3();

        // Set the bucket name, key (path to the object), and expiration time
        const bucketName = process.env.AWS_BUCKET_NAME
        const newUrl = pdfurl.replace(process.env.AWS_IMAGE_URL, "")
        const key = newUrl;
        const expires = process.env.PDF_EXPIRY_TIME * 60; // URL expiration time in seconds

        // Generate a pre-signed URL
        const url = s3.getSignedUrl('getObject', {
            Bucket: bucketName,
            Key: key,
            Expires: expires,
            // Protocol: 'https'
        });
        return url;
    } catch (error) {
        dump(error, 'signed url error')
    }
}
exports.copyFile = async function (sourceKey, destinationKey) {
    try {
        const s3 = new AWS.S3({
            accessKeyId: process.env.AWS_ACCESS_KEY,
            secretAccessKey: process.env.AWS_SECRET_KEY,
            region: process.env.AWS_BUCKET_REGION,
        });

        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            CopySource: `/${process.env.AWS_BUCKET_NAME}/${sourceKey}`,
            Key: destinationKey
        };

        return new Promise((resolve, reject) => {
            s3.copyObject(params, function (err, data) {
                if (err) {
                    console.log("Error copying file", err);
                    return reject(err);
                }
                return resolve(data);
            });
        });
    } catch (error) {
        console.error("Error copying file:", error);
        throw new Error("File copy failed");
    }
};
exports.checkIfFileExists = async function (fileKey) {
    const s3 = new AWS.S3({
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY,
        region: process.env.AWS_BUCKET_REGION,
    });

    const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: fileKey,
    };

    try {
        await s3.headObject(params).promise(); // Check if file exists
        return true; // File exists
    } catch (err) {
        if (err.code === 'NotFound') {
            return false; // File does not exist
        }
        throw err; // Other errors
    }
}
exports.deleteAllFilesFromFolder = async function (folderName = null) {
    try {
        if (process.env.AWS == 'true') {
            // Initialize the S3 client with credentials
            const s3 = new AWS.S3({
                accessKeyId: folderName ? process.env.AWS_ACCESS_KEY : process.env.PUBLIC_AWS_ACCESS_KEY,
                secretAccessKey: folderName ? process.env.AWS_SECRET_KEY : process.env.PUBLIC_AWS_SECRET_KEY,
                region: process.env.AWS_BUCKET_REGION,
            });

            // List all objects in the specified folder
            let params = {
                Bucket: folderName ? process.env.AWS_BUCKET_NAME : process.env.PUBLIC_AWS_BUCKET_NAME,
                Prefix: folderName ? folderName + "/" : '', // Prefix specifies the folder
            };

            const objects = await s3.listObjectsV2(params).promise();
            if (objects.Contents.length === 0) {
                console.log("No files found in the folder.");
                return Promise.resolve('No files to delete.');
            }

            // Prepare the delete request for all objects found in the folder
            const deleteParams = {
                Bucket: params.Bucket,
                Delete: {
                    Objects: objects.Contents.map(item => ({
                        Key: item.Key,
                    })),
                },
            };

            // Delete the objects
            const deleteResponse = await s3.deleteObjects(deleteParams).promise();
            console.log("Deleted files:", deleteResponse);
            return Promise.resolve(deleteResponse);  // Return the result of the deletion

        } else {
            console.log("AWS is not enabled.");
            return Promise.reject("AWS not enabled");
        }
    } catch (error) {
        console.error("Error deleting files:", error);
        return Promise.reject(error);  // Reject if any error occurs
    }
};
exports.getFileCountInFolder = async function (folderKey) {
    try {
        const s3 = new AWS.S3({
            accessKeyId: process.env.AWS_ACCESS_KEY,
            secretAccessKey: process.env.AWS_SECRET_KEY,
            region: process.env.AWS_BUCKET_REGION,
        });

        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Prefix: folderKey, // The folder name or path (e.g., 'folder_name/')
        };

        const listFiles = async (params) => {
            let totalFiles = 0;
            let continuationToken = null;

            do {
                // List the objects in the folder
                const response = await s3.listObjectsV2({
                    ...params,
                    ContinuationToken: continuationToken,
                }).promise();

                totalFiles += response.Contents.length;

                // If there are more files to list, continue with the next page of results
                continuationToken = response.IsTruncated ? response.NextContinuationToken : null;
            } while (continuationToken);

            return totalFiles;
        };

        const fileCount = await listFiles(params);
        console.log("file count", fileCount);

        return fileCount;
    } catch (error) {
        console.error("Error counting files in folder:", error);
        throw new Error("Failed to count files");
    }
};


exports.downloadPdfFromS3 = async (bucket, key) => {
    const s3 = new AWS.S3({
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY,
        region: process.env.AWS_BUCKET_REGION,
    });

    const params = {
        Bucket: bucket,
        Key: key,
    };

    const fileData = await s3.getObject(params).promise();
    return fileData.Body; // Buffer
};


exports.addBlankPage = async (pdfBuffer) => {
    const pdfDoc = await PDFDocument.load(pdfBuffer);

    const lastPage = pdfDoc.getPage(pdfDoc.getPageCount() - 1);
    const { width, height } = lastPage.getSize();

    pdfDoc.addPage([width, height]);

    const modifiedPdfBytes = await pdfDoc.save();
    return Buffer.from(modifiedPdfBytes);
};

exports.uploadPdfToS3 = async (buffer, bucket, key) => {
    const s3 = new AWS.S3({
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY,
        region: process.env.AWS_BUCKET_REGION,
    });

    const params = {
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: 'application/pdf',
    };

    await s3.upload(params).promise();
};


exports.compressPdf = async (pdfBuffer) => {
    const pdfDoc = await PDFDocument.load(pdfBuffer, { ignoreEncryption: true });

    // Optional: Clear metadata fields
    pdfDoc.setTitle('');
    pdfDoc.setAuthor('');
    pdfDoc.setSubject('');
    pdfDoc.setKeywords([]);
    pdfDoc.setProducer('');
    pdfDoc.setCreator('');

    // Either remove or set to a fixed date (but not undefined)
    const now = new Date();
    pdfDoc.setCreationDate(now);
    pdfDoc.setModificationDate(now);

    const compressedPdfBytes = await pdfDoc.save({
        useObjectStreams: true,
    });

    return Buffer.from(compressedPdfBytes);
};
