import mysql2 from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const bdd = mysql2.createPool({
    host:"localhost",
    user:"root",
    password:"H@ppy15021991",
    database:"users",
    port: 3306
});

bdd.getConnection()
.then(() =>
console.log("database OK 🟢​"))
    .catch(error => console.error("database KO 🔴​", error));


export default bdd;