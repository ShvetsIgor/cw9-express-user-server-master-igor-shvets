import {Post} from "../model/post.js";

export interface PostService {
    getAllPosts(): Post[];
    getPostById(postId: number): Post | null;
    getPostsByName(userName: string): Post[] | undefined;
    addPost(post: Post): void;
    removePost(postId: number): Post | null;
}

