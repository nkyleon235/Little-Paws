require("dotenv").config({
    path: "../.env"
});

const app = require("./app");
const createDemoUser = require("./services/seedService");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Crear usuario de domostración
        await createDemoUser();

        // Iniciar servidor
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Backend running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting sever:", error);
        process.exit(1);
    }
};

startServer();