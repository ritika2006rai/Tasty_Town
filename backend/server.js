require("dotenv").config();
console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));

const app = require("./src/app");
const connectDB = require("./src/db/db");

async function startServer() {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });
    } catch (error) {
        console.error("Server startup error:", error.message);
    }
}

startServer();
