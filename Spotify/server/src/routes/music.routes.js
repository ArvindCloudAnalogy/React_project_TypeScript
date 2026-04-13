const express = require("express");
const musicController = require("../controller/music.controller");
const multer = require("multer");
const authMiddleware = require("../middlewares/auth.middleware");



const upload = multer({
    storage: multer.memoryStorage()
});


const router = express.Router();

router.post("/", authMiddleware.authArtist, upload.single("music"), musicController.createMusic);
router.get("/", authMiddleware.authUser, musicController.getAllMusic);

router.post("/albums", authMiddleware.authArtist, musicController.createAlbum);
router.get("/albums", authMiddleware.authUser, musicController.getAlbum);
router.get("/albums/:albumId", authMiddleware.authUser, musicController.getAlbumById);

router.post('/create', authMiddleware.authArtist, upload.single("music"), musicController.createMusic);
router.post('/album', authMiddleware.authArtist, musicController.createAlbum);

router.get('/getmusic', authMiddleware.authUser, musicController.getAllMusic);
router.get('/getalbums', authMiddleware.authUser, musicController.getAlbum);
router.get('/album/:albumId', authMiddleware.authUser, musicController.getAlbumById);






module.exports = router;



