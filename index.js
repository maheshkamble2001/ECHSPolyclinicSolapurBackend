const express = require("express");
const app = express();
require("dotenv").config();
const fileUpload = require("express-fileupload");
var http = require("http");
var https = require("https");
const cors = require("cors");
var bodyParser = require("body-parser");
const port = process.env.APP_PORT;
const environment = process.env.NODE_ENV;
const fs = require("fs");
app.use(bodyParser.json());
var admin = require("firebase-admin");
// var serviceAccount = require("./config/shubhramobileapp-firebase-adminsdk-95rby-1c9ec7d4f2.json");
var morgan = require("morgan");
var path = require("path");
var rfs = require("rotating-file-stream");
const socket = require("socket.io");
// create a rotating write stream
var accessLogStream = rfs.createStream("access.log", {
  interval: "1d", // rotate daily
  path: path.join(__dirname, "log"),
});

// setup the logger
app.use(morgan("combined", { stream: accessLogStream }));

app.use(
  express.urlencoded({
    extended: false,
  })
);


// List of allowed origins
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  // 'http://192.168.1.8:5173',
  // 'http://192.168.1.43:5173',
  // 'http://192.168.1.48:5173',
  // 'http://192.168.1.49:5173'
];


const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // allow curl/postman
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.error("Blocked by CORS:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};


app.use(cors());

app.use(fileUpload());

app.use("/storage", express.static("storage"));
app.use("/result", express.static("result"));
app.use("/invoice", express.static("invoice"));

app.use("/StudentPhotos", express.static("StudentPhotos"));
app.use("/uploads", express. static("uploads"));

app.use((err, req, res, next) => {
  console.error(err.stack);

  // Check if the error is a network error
  if (err.code === 'ECONNRESET' || err.code === 'ECONNREFUSED') {
    // Send a custom response for network errors
    return res.status(500).send('Network Error: Please try again later');
  }

  // For other types of errors, send a generic error response
  res.status(500).send('Internal Server Error');
});

app.use(bodyParser.json());
if (environment == "production") {
  app.use(morgan("dev"));
}

const db = require("./models");

require("./routes/index")(app);
require("./app/helper/global");
global.__basedir = __dirname;
//swagger implementation start here
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUI = require("swagger-ui-express");
const swaggerURL =
  environment == "test"
    ? "http://3.12.253.202:5254/"
    : "http://localhost:1111/";
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Shubhra Ranjan",
      version: "1.0.0",
    },
    servers: [
      {
        url: swaggerURL,
      },
    ],
  },
  apis: ["./routes/*.js"],
};
const swaggerSpec = swaggerJSDoc(options);
const swaggerDocument = require("./swagger.json");
const { dump } = require("./app/helper/logs");
app.use(
  "/api-docs",
  function (req, res, next) {
    swaggerDocument.host = req.get("host");
    req.swaggerDoc = swaggerDocument;
    next();
  },
  swaggerUI.serveFiles(swaggerDocument, options),
  swaggerUI.setup()
);

// admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount)
// });

//swagger implementation end here

// db.sequelize.sync({ force: false }).then(function () {
db.sequelize
  .authenticate()
  .then(function () {
    if (environment == "test" || environment == "development") {
      var server = require("http").createServer(app);
      app.listen(port, () => {
        console.log(`Local/Development environment listening on port ${port}`);
      });
    } else if (environment == "production") {
      
      /* Certificate */
      var privateKey = fs.readFileSync("./ssl/privkey.pem");
      var certificate = fs.readFileSync("./ssl/fullchain.pem");
      // var ca = fs.readFileSync('gd_bundle-g2-g1.crt');
      var credentials = {
        key: privateKey,
        cert: certificate,
        // ca: ca
      };
      var server = require("https").createServer(credentials, app);
        
      var ss = app.listen(port, () => {
        console.log(`Live environment listening on port ${port}`);
      });
      const io1 = socket(ss, {
        cors: {
            origin: "*"
        }
    }).listen(ss);
      require('./app/controller/v1/socket/videoHistoryController')(io1);
    }
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

