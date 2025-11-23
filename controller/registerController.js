import registerModel from "../model/registerModel.js";

const getRegister = async (req, res) => {
    try {
        const register = await registerModel.register();
        res.status(201);
        res.json(register);
    } catch (error) {
        res.status(500);
        res.json({ message: "Erreur serveur lors de l'inscription."});
    }
}




export default getRegister;