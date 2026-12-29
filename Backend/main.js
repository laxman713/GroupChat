const express = require("express");
require("dotenv").config();
const path = require("path");
const app = express();
const cors = require("cors");
const signupRoute = require("./routes/signupRoute");
const signinRoute = require("./routes/signinRoute");

const sequelize = require("./config/database");
require("./models/users");




const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/",signupRoute);
app.use("/",signinRoute);


app.use(express.static(
    path.join(__dirname, "../Frontend/dist")
));
app.get(/.*/, (req, res) => {
    res.sendFile(
        path.join(__dirname, "../Frontend/dist/index.html")
    );
});

sequelize.sync()
    .then(() => {
        console.log("Tables synchronized");

        app.listen(port, () => {
            console.log("Server is running");
        });
    })
    .catch((err) => {
        console.error("Table synchronization failed:", err);
        process.exit(1);
    });