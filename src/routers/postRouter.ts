import express from "express";
import {postControllerEmbedded as controller} from "../controllers/PostController.js";

export const postRouter = express.Router();

postRouter.use((req, res, next) => {
    console.log("Got request " + req.url);
    next();
})

postRouter.get('/', (req, res) => {
    controller.getAllPosts(req, res);
})

postRouter.get('/byId', (req, res) => {
    controller.getPostById(req, res);
})

postRouter.post('/', async (req, res) => {
    await controller.addPost(req, res);
})

postRouter.delete('/', (req, res) => {
    controller.removePost(req, res);
})

postRouter.get('/user/:userName', (req, res) => {
    controller.getPostsByName(req, res);
})