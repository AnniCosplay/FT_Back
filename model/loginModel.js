import bdd from "../config/bdd.js";

const login = async () => {
    const sql = "SELECT * FROM users WHERE email = ?";
    const [rows] = await bdd.query(sql, [email]);
    
    if (rows.length === 0) {
        return null;
    }

    const user = [0];

    if (user.password !== password) {
        return null;
    }

    return user;
}

export default login;