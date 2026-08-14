const express = require("express");
const pool = require("./db");
const authRoutes = require("./routes/auth");
const app = express();
app.use(express.json());
app.use(authRoutes);
pool.query("SELECT NOW()", (err, result) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Database connected!");
        console.log(result.rows[0]);
    }
});

app.get("/", (req, res) => {
    res.send("Hello Bhavya! Server is running.");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});