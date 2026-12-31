const express = require("express");

const app = express();
app.use(express.json());

const servers = new Map();

app.get("/", (req, res) => {
    res.send("KATAKURI V2 FINDER ONLINE");
});

app.post("/report", (req, res) => {
    const { jobId, confirmed } = req.body;

    if (!jobId || confirmed !== true) {
        return res.status(400).json({
            error: "Servidor não confirmado"
        });
    }

    servers.set(jobId, {
        jobId,
        time: new Date().toISOString()
    });

    res.json({ success: true });
});

app.get("/servers", (req, res) => {
    res.json([...servers.values()]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Katakuri Finder iniciado!");
});
