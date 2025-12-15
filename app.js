const express = require('express');
require('dotenv').config();
const cors = require("cors");
const PORT = process.env.PORT || 8080;

const app = express();
app.use(express.json());
app.use(cors());

const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/admin", adminRoutes);

app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
