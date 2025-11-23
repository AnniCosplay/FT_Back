import usersModel from "../model/usersModel.js";

const getAllUsers = async (req, res) => {
    try {
        const users = await usersModel.fetchAllUsers();
        res.status(200);
        res.json(users);
    } catch (error) {
        res.status(500);
        res.json({ message:"Erreur serveur lors de la récupération des utilisateurs."});
    }
}

const getUserById = async (req, res) => {
    try {
       const id = req.params.id;
       const user = await usersModel.fetchUserById(id);
       if (user) {
        res.status(200);
        res.json(user);
       } else{
        res.status(404);
        res.json({ message: "Utilisateur non trouvé ou pas de modification."});
       }
    } catch (error) {
        res.status(500);
        res.json({ message: "Erreur serveur lors de la récupération de utilisateur id."});
    }
}

const createUser = async (req, res) => {
    try {
        const {nom, prenom, email, password, role, create_at} = req.body;
        const createUser = await usersModel.createUser(nom, prenom, email, password, role, create_at);
        res.status(201);
        res.json(createUser);
    } catch (error) {
        res.status(500);
        res.json({ message: "Erreur serveur lors de la création de l'utilisateur."});
    }
}

const updateUser = async (req, res) => {
    try {
       const id = req.params.id;
       const {nom, prenom, email, password, role, create_at} = req.body;
       const updateUser = await usersModel.updateUser(id, nom, prenom, email, password, role, create_at);
       if (updateUser === 0) {
        res.status(404);
        res.json({ message: "Utilisateur non trouvé."});
       } else{
        res.status(201);
        res.json(updateUser);
       }
    } catch (error) {
       res.status(500);
       res.json({ message: "Erreur serveur lors de la mise à jour de l'utilisateur."}); 
    }
}

const deleteUser = async (req, res) => {
    try {
       const id = req.params.id;
       const deleteUser = await usersModel.deleteUser(id);
       if (deleteUser === 0) {
        res.status(404);
        res.json({ message: "Utilisateur non trouvé."});
       } else{
        res.status(200);
        res.json(deleteUser);
       } 
    } catch (error) {
        res.status(500);
        res.json({ message: "Erreur serveur lors de la suppression de l'utilisateur."});
    }
}

export default {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
}