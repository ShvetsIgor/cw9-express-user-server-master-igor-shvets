import {Post} from "../model/post.js";

export interface PostService {
    getAllPosts(): Post[];
    getPostById(postId: number): Post | undefined;
    getPostsByUserName(userName: string): Post | undefined;
    addPost(post: Post): boolean;
    removePost(postId: number): Post | undefined;
}

