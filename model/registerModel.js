import bdd from "../config/bdd.js";

const register = async (nom, prenom, email, password) => {
    const sql = "INSERT INTO users (nom, prenom, email, password) VALUES (?, ?, ?, ?);";
    const [result] = await bdd.query(sql, [nom, prenom, email, password]);
    return result.insertId;
}

export default register;
