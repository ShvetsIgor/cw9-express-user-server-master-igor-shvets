import {PostService} from "../service/PostService.js";
import {responseJson, responseText} from "../utils/tools.js";
import {Request, Response} from "express";
import {postSchema} from "../joiSchemas/postSchema.js";
import {HttpError} from "../errorHandler/HttpError.js";
import {Post} from "../model/post.js";
import {postServiceEmbedded} from "../service/PostServiceEmbedded.js";


export class PostController {

    constructor(private postService: PostService) {
    }

    getAllPosts(req: Request, res: Response) {
        const result = this.postService.getAllPosts();
        responseJson(res, 200, result);
    }

    getPostById(req: Request, res: Response) {

        const {postId} = req.query;

        if (postId) {
            const result = this.postService.getPostById(+postId);
            if (result)
                responseJson(res, 200, result);
            else
                throw new HttpError(404, `Post with id ${postId} not found`);
        }
        else
            throw new HttpError(400, "No request params found");
    }

    getPostsByUserName(req: Request, res: Response) {

        const {userName} = req.params;

        const result = this.postService.getPostsByUserName(userName as string);
        if (result?.length === 0)
            throw new HttpError(404, `Post with userName ${userName} not found`);
        if (result) {
            responseJson(res, 200, result);
        }
    }

    async addPost(req: Request, res: Response) {

        const body = req.body;
        const {error} = postSchema.validate(body);
        if (error)
            throw new HttpError(400, error.message);

        const result = this.postService.addPost(body as Post)
        if (result)
            responseText(res, 201, "Post was successfully added")
        else
            throw new HttpError(409, "Post already exists")
    }

    removePost(req: Request, res: Response) {

        const {postId} = req.query;

        if (postId) {
            const result = this.postService.removePost(+postId);
            if (result)
                responseText(res, 200, "Post was successfully removed")
            else
                throw new HttpError(404, `Post with id ${postId} not found`);
        }
        else
            throw new HttpError(400, "No request params found");
    }

}

export const postControllerEmbedded = new PostController(postServiceEmbedded);