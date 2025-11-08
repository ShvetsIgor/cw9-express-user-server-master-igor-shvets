import {PostService} from "./PostService.js";
import {Post} from "../model/post.js";
import {HttpError} from "../errorHandler/HttpError.js";
import {UserService} from "./UserService.js";
import {myLogger} from "../utils/logger.js";
import {Readable} from "node:stream";
import fs from "fs";
import {PostPersistanceFileService} from "./PostPersistanceFileService.js";
import {pipeline} from "node:stream/promises";
import {userServiceEmbedded} from "./UserServiceEmbedded.js";

export class PostServiceEmbedded implements PostService, PostPersistanceFileService {

    private posts: Post[] = [{id: 1, userId: 7, title: "First post", text: "First post text"}];

    constructor(private userService: UserService) {
    }

    getAllPosts(): Post[] {
        return [...this.posts];
    }

    getPostById(postId: number) {
        const post = this.posts.find(post => post.id === postId);
        if (!post) throw new HttpError(404, "Post not found");
        return post;
    }

    addPost(post: Post): void {
        const user = this.userService.getUserById(post.userId);
        if (!user) throw new HttpError(404, "User not found");

        if (this.posts.find(p => p.id === post.id))
            throw new HttpError(409, "Post already exists");

        this.posts.push(post);
    }

    removePost(postId: number) {
        const index = this.posts.findIndex(p => p.id === postId)
        return index === -1 ? null : this.posts.splice(index, 1)[0];
    }

    getPostsByName(userName: string): Post[] {

        const user = this.userService.getUserByName(userName);
        if (!user) throw new HttpError(404, "User not found");
        const uid = Number(user.id);
        const posts = this.posts.filter(p => Number(p.userId) === uid);
        return [...posts]
    }

    async savePostsToFile(): Promise<void> {
        const data = JSON.stringify(this.posts);
        const src = Readable.from([data], {objectMode: false});
        const dest = fs.createWriteStream("posts.txt", {encoding: "utf8"});

        try {
            await pipeline(src, dest);
            myLogger.toFile("Posts were successfully saved to file");
        } catch (err) {
            myLogger.toFile("Error! Posts not saved!!!");
            throw err;
        }
    }

    restorePostsFromFile(): Promise<void> {
        return new Promise((resolve, reject) => {
            const readStream = fs.createReadStream("posts.txt", {encoding: "utf8", highWaterMark: 32});
            let result = "";

            readStream.on("data", chunk => {
                result += chunk;
            });

            readStream.on("end", () => {
                try {
                    this.posts = result ? JSON.parse(result) : [];
                    myLogger.toFile("Data was restored from file");
                    resolve();
                } catch (e) {
                    this.posts = [{id: 2, userId: 7, title: "First post RESTORED", text: "First post text RESTORED"}];
                    myLogger.toFile("Error parsing data. Default posts array");
                    resolve();
                }
            });

            readStream.on("error", (err: any) => {
                if (err?.code === "ENOENT") {
                    this.posts = [{ id: 2, userId: 7, title: "First post RESTORED after ERR", text: "First post text RESTORED after ERR"}];
                    myLogger.toFile("File not found. Default posts array");
                    resolve();
                } else {
                    myLogger.toFile("Read error");
                    reject(err);
                }
            });
        });
    }
}

export const postServiceEmbedded = new PostServiceEmbedded(userServiceEmbedded);