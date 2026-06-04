import dotenv from 'dotenv'
dotenv.config();

import app from "./app.js";
import conn_db from "./config/db.js";

const PORT = process.env.PORT || 5000;

conn_db()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        });
    })
    .catch(() => {
        process.exit(1);
    });

