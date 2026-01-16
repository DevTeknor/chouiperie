import * as postRepository from '../repositories/postRepository';
import { PostWithUser } from '../repositories/postRepository';

import * as imageRepository from '../repositories/imageRepository';

export async function createPost(title: string, content: string, userId: number, imageIds: number[] = [], parentId: number | null = null): Promise<number> {
    const postId = await postRepository.createPost(title, content, userId, parentId);
    if (imageIds.length > 0) {
        await imageRepository.linkImagesToPost(imageIds, postId);
    }
    return postId;
}

export async function getAllPosts(currentUserId: number = 0): Promise<PostWithUser[]> {
    return await postRepository.getAllPosts(currentUserId);
}

export async function getRecentPosts(): Promise<PostWithUser[]> {
    return await postRepository.getRecentPosts();
}

export async function getPostById(postId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] }) | null> {
    return await postRepository.getPostById(postId, currentUserId);
}

export async function getReplies(postId: number, currentUserId: number = 0): Promise<PostWithUser[]> {
    return await postRepository.getReplies(postId, currentUserId);
}

export async function toggleLike(postId: number, userId: number): Promise<boolean> {
    return await postRepository.toggleLike(postId, userId);
}

export async function updatePostById(postId: number, title: string, content: string): Promise<number> {
    return await postRepository.updatePostById(postId, title, content);
}

export async function deletePostById(postId: number): Promise<{ message: string } | null> {
    return await postRepository.deletePostById(postId);
}
