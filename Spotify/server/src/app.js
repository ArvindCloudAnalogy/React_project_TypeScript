const cookieParser = require("cookie-parser");
const cors = require("cors");
const express = require("express");
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const musicRoutes = require("./routes/music.routes");

const app = express();

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({
	origin: CLIENT_URL,
	credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/api/health", (req, res) => {
	return res.status(200).json({
		status: "ok",
		timestamp: new Date().toISOString(),
	});
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/music", musicRoutes);

app.use((req, res) => {
	return res.status(404).json({
		message: "Route not found",
	});
});

app.use((error, req, res, next) => {
	console.error(error);

	return res.status(error.status || 500).json({
		message: error.message || "Something went wrong",
	});
});


module.exports = app