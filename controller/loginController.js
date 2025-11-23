import loginModel from "../model/loginModel.js";

const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await loginModel.login(email, password);
        if (user) {
            res.status(404);
            res.json({ message: "Email ou password incorrect."});
        } else{
            res.status(200);
            res.json({ message: "Login OK", user});
        }
    } catch (error) {
        res.status(500);
        res.json({ message: "Erreur serveur lors de la tentative de connexion."});
    }
}

export default loginUser;