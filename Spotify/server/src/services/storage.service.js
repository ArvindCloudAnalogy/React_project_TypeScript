const ImageKit = require("@imagekit/nodejs");

let imagekitClient;

function getImageKitClient() {
    if (imagekitClient) return imagekitClient;

    if (!process.env.IMAGEKIT_PRIVATE_KEY) {
        throw new Error("IMAGEKIT_PRIVATE_KEY is not configured");
    }

    imagekitClient = new ImageKit({
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    });

    return imagekitClient;
}


async function uploadFile(file){
    const imagekit = getImageKitClient();

    const result = await imagekit.files.upload({
        file: file,
        fileName: "music_"+Date.now()+".mp3",
        folder:"spotify_testing/music"
    });

    return result;
}

module.exports = uploadFile;