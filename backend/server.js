const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express(); // ✅ APP PEHLE BANEGAA

app.use(cors());
app.use(express.json());

/* ------------------ Swagger Setup ------------------ */
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Prime Task API",
      version: "1.0.0",
      description: "API Documentation for Assignment",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
 apis: ["./routes/*.js"],
};

const specs = swaggerJsDoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
/* --------------------------------------------------- */

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});