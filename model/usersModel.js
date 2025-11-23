import bdd from "../config/bdd.js";

const fetchAllUsers = async () => {
    const sql = "SELECT * FROM users";
    const [rows] = await bdd.query(sql);
    return rows;
}

const fetchUserById = async (id) => {
    const sql = "SELECT id, nom, prenom, email, password, role, create_at WHERE id = ?";
    const [rows] = await bdd.query(sql, [id]);
    return rows[0];
}

const createUser = async (nom, prenom, email, password, role, create_at) => {
    const sql = "INSERT INTO users (nom, prenom, email, password, role, create_at) VALUES (?, ?, ?, ?, ?, ?);";
    const [result] = await bdd.query(sql, [nom, prenom, email, password, role, create_at]);
    return result.insertId;
}

const updateUser = async (id, nom, prenom, email, password, role, create_at) => {
    const sql = "UPDATE users SET nom, prenom, email, password, role, create_at = ? WHERE id = ?;";
    const [result] = await bdd.query(sql, [nom, prenom, email, password, role, create_at, id]);
    return result.affectedRows;
}

const deleteUser = async (id) => {
    const sql = "DELETE FROM users WHERE id = ?;";
    const [result] = await bdd.query(sql, [id]);
    return result.affectedRows;
}

export default {
    fetchAllUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser
}