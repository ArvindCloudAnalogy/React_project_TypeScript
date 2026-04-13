const jwt = require("jsonwebtoken");

function getTokenFromRequest(req) {
    const cookieToken = req.cookies?.token;
    if (cookieToken) return cookieToken;

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        return authHeader.slice(7);
    }

    return null;
}

async function authArtist(req, res, next) {
    const token = getTokenFromRequest(req);
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "artist") {
            return res.status(403).json({ message: "You don't have access" });

        }
        req.user = decoded;
        next();


    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Unauthorized" });

    }

}

async function authUser(req, res, next) {
    const token = getTokenFromRequest(req);
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "artist" && decoded.role !== "user" && decoded.role !== "admin") {
            return res.status(403).json({ message: "You don't have access" });

        }
        req.user = decoded;
        next();


    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Unauthorized" });

    }

}

async function authAdmin(req, res, next) {
    const token = getTokenFromRequest(req);
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "admin") {
            return res.status(403).json({ message: "Admin access required" });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

module.exports = { authArtist, authUser, authAdmin };
