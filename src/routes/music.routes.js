const express = require('express');
const musicCotroller = require('../controllers/music.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');


const upload = multer({
    storage:multer.memoryStorage()
})



const router = express.Router();

router.post('/upload', authMiddleware.authArtist, upload.single('music'), musicCotroller.uploadMusic);


router.post('/album', authMiddleware.authArtist, musicCotroller.createAlbum);

router.get('/', authMiddleware.authUser, musicCotroller.getAllMusics)

router.get('/album', authMiddleware.authUser, musicCotroller.getAllAlbums)

router.get('/album/:albumId', authMiddleware.authUser, musicCotroller.getAlbumById)






module.exports = router;