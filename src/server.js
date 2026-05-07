import app from './app.js';
import dotenv from 'dotenv';
import { router } from "./routers/wine-router.js"

//read environment variables
dotenv.config();

const port = process.env.PORT;

app.use("/wines", router)

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
})