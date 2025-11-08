import express from "express";
import {postControllerEmbedded as controller} from "../controllers/PostController.js";
import {userRouter} from "./userRouter.js";

export const postRouter = express.Router();

userRouter.use((req, res, next) => {
    console.log("Got request " + req.url);
    next();
})

postRouter.get('api/posts', (req, res) => {
    controller.getAllPosts(req, res);
})

postRouter.get('api/posts/byId', (req, res) => {
    controller.getPostById(req, res);
})

postRouter.post('api/posts', async (req, res) => {
    await controller.addPost(req, res);
})

postRouter.delete('api/posts', (req, res) => {
    controller.removePost(req, res);
})

postRouter.get('api/posts/user/:id', (req, res) => {
    controller.getPostsByUserName(req, res);
})