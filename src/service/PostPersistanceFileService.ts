export interface PostPersistanceFileService {
    savePostsToFile(): Promise<void>;
    restorePostsFromFile(): Promise<void>;
}