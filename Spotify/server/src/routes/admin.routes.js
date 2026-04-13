const express = require("express");
const adminController = require("../controller/admin.controller");
const { authAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(authAdmin);

router.get("/artists", adminController.getArtists);
router.get("/tracks", adminController.getTracks);
router.get("/albums", adminController.getAlbums);

router.delete("/artists/:artistId", adminController.deleteArtist);
router.delete("/tracks/:trackId", adminController.deleteTrack);
router.delete("/albums/:albumId", adminController.deleteAlbum);

module.exports = router;
