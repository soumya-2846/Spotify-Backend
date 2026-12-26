const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const { uploadFile } = require('../services/storage.service');  
const jwt = require('jsonwebtoken')


async function uploadMusic(req, res){
    

    const {title} = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'));

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message:"Music uploaded successfully",
        music:{
            id:music._id,
            title:music.title,
            uri:music.uri,
            artist:music.artist
        } 
    })

}

async function createAlbum(req, res){

    
         const {title, musics} = req.body;

         const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics
         })

         res.status(201).json({
            message: "Album created successfully",
            album : {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
         })


}

async function getAllMusics(req, res){

    const musics = await musicModel
    .find()
    .skip(1)
    .limit(2)
    .populate('artist', 'name');

    res.status(201).json({
        message: "Music fetched successfully",
        musics
    })
}

async function getAllAlbums(req, res){

    const albums = await albumModel.find().select("title artist").populate('artist', 'name')

    res.status(201).json({
        message: "Albums fetched successfully",
        albums
    })
}

async function getAlbumById(req, res){

    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate('artist', 'name').populate('musics', 'title uri');

    if(!album){
        return res.status(404).json({message:"Album not found"})
    }

    return res.status(201).json({
        message: "Album fetched successfully",
        album
    })
}


module.exports = {uploadMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById}