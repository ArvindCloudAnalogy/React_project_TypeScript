const albumModel = require("../module/album.model");
const musicModel = require("../module/music.model");
const userModel = require("../module/user.model");

async function getArtists(req, res) {
    try {
        const artists = await userModel
            .find({ role: "artist" })
            .select("_id username email role createdAt")
            .sort({ createdAt: -1 });

        const artistIds = artists.map((artist) => artist._id);

        const [musicCounts, albumCounts] = await Promise.all([
            musicModel.aggregate([
                { $match: { artist: { $in: artistIds } } },
                { $group: { _id: "$artist", count: { $sum: 1 } } },
            ]),
            albumModel.aggregate([
                { $match: { artist: { $in: artistIds } } },
                { $group: { _id: "$artist", count: { $sum: 1 } } },
            ]),
        ]);

        const musicCountMap = new Map(musicCounts.map((item) => [String(item._id), item.count]));
        const albumCountMap = new Map(albumCounts.map((item) => [String(item._id), item.count]));

        return res.status(200).json({
            artists: artists.map((artist) => ({
                _id: artist._id,
                username: artist.username,
                email: artist.email,
                role: artist.role,
                createdAt: artist.createdAt,
                trackCount: musicCountMap.get(String(artist._id)) || 0,
                albumCount: albumCountMap.get(String(artist._id)) || 0,
            })),
        });
    } catch (error) {
        return res.status(500).json({ message: "Unable to fetch artists" });
    }
}

async function getTracks(req, res) {
    try {
        const tracks = await musicModel
            .find()
            .sort({ createdAt: -1 })
            .populate("artist", "username email role");

        return res.status(200).json({ tracks });
    } catch (error) {
        return res.status(500).json({ message: "Unable to fetch tracks" });
    }
}

async function getAlbums(req, res) {
    try {
        const albums = await albumModel
            .find()
            .sort({ createdAt: -1 })
            .populate("artist", "username email role")
            .populate("musics", "_id title uri createdAt");

        return res.status(200).json({ albums });
    } catch (error) {
        return res.status(500).json({ message: "Unable to fetch albums" });
    }
}

async function deleteTrack(req, res) {
    try {
        const { trackId } = req.params;

        const deletedTrack = await musicModel.findByIdAndDelete(trackId);
        if (!deletedTrack) {
            return res.status(404).json({ message: "Track not found" });
        }

        await albumModel.updateMany(
            { musics: deletedTrack._id },
            { $pull: { musics: deletedTrack._id } },
        );

        return res.status(200).json({ message: "Track deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Unable to delete track" });
    }
}

async function deleteAlbum(req, res) {
    try {
        const { albumId } = req.params;

        const deletedAlbum = await albumModel.findByIdAndDelete(albumId);
        if (!deletedAlbum) {
            return res.status(404).json({ message: "Album not found" });
        }

        return res.status(200).json({ message: "Album deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Unable to delete album" });
    }
}

async function deleteArtist(req, res) {
    try {
        const { artistId } = req.params;

        if (String(req.user.id) === String(artistId)) {
            return res.status(400).json({ message: "You cannot delete yourself" });
        }

        const artist = await userModel.findOne({ _id: artistId, role: "artist" });
        if (!artist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        const tracks = await musicModel.find({ artist: artistId }).select("_id");
        const trackIds = tracks.map((track) => track._id);

        await Promise.all([
            albumModel.deleteMany({ artist: artistId }),
            musicModel.deleteMany({ artist: artistId }),
            albumModel.updateMany({ musics: { $in: trackIds } }, { $pull: { musics: { $in: trackIds } } }),
            userModel.deleteOne({ _id: artistId }),
        ]);

        return res.status(200).json({ message: "Artist and related content deleted" });
    } catch (error) {
        return res.status(500).json({ message: "Unable to delete artist" });
    }
}

module.exports = {
    getArtists,
    getTracks,
    getAlbums,
    deleteTrack,
    deleteAlbum,
    deleteArtist,
};
