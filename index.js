const express = require("express");
const app = express();

console.log("Starting server...");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

app.post("/generate-response", (req, res) => {
    const { input } = req.body;

    const response = `Processed response for: ${input}`;

    res.json({
        success: true,
        output: response
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});