import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import loginRoutes from "./routes/loginRoutes.js";
import registerRoutes from "./routes/registerRoutes.js";
import usersRoutes from "./routes/usersRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Bienvenue dans l'API du gestionnaire des utilisateurs."); 
});

app.use("/user/login", loginRoutes);
app.use("/user/register", registerRoutes);
app.use("/user/users", usersRoutes);

app.listen(process.env.SERVER_PORT, () => {
    console.log(`L'API est lancée sur http://127.0.0.1:${process.env.SERVER_PORT}`);
});
