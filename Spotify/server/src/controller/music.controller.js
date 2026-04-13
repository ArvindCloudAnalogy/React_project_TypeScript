const musicModel = require("../module/music.model");
const uploadFile = require("../services/storage.service");
const albumModel = require("../module/album.model");

async function createMusic(req, res) {
    try {
        const { title } = req.body;
        const file = req.file;

        if (!title || !file) {
            return res.status(400).json({
                message: "title and music file are required",
            });
        }

        const result = await uploadFile(file.buffer.toString("base64"));
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id,
        });

        return res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to create music",
        });
    }
}

async function createAlbum(req, res) {
    try {
        const { title, musics } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "title is required",
            });
        }

        const normalizedMusics = Array.isArray(musics) ? musics : [];
        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: normalizedMusics,
        });

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to create album",
        });
    }
}

async function getAllMusic(req, res) {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Math.min(Number(req.query.limit) || 10, 50);
        const search = req.query.search || "";

        const query = search
            ? { title: { $regex: search, $options: "i" } }
            : {};

        const total = await musicModel.countDocuments(query);
        const musics = await musicModel
            .find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 })
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Music fetched successfully",
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            musics,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch music",
        });
    }
}

async function getAlbum(req, res) {
    try {
        const albums = await albumModel
            .find()
            .select("title artist")
            .sort({ createdAt: -1 })
            .populate("artist", "username email");

        return res.status(200).json({
            message: "Albums fetched successfully",
            albums,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch albums",
        });
    }
}

async function getAlbumById(req, res) {
    try {
        const albumId = req.params.albumId;
        const album = await albumModel
            .findById(albumId)
            .populate("artist", "username email")
            .populate({
                path: "musics",
                populate: {
                    path: "artist",
                    select: "username email",
                },
            });

        if (!album) {
            return res.status(404).json({
                message: "Album not found",
            });
        }

        return res.status(200).json({
            message: "Album fetched successfully",
            album,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch album",
        });
    }
}

module.exports = { createMusic, createAlbum, getAllMusic, getAlbum, getAlbumById };