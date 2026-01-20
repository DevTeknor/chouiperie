import * as postRepository from '../repositories/postRepository';
import { PostWithUser } from '../repositories/postRepository';

import * as imageRepository from '../repositories/imageRepository';

import * as notificationService from './notificationService';

// Helper to parse "👍:2,😂:1" string into object
const parseReactions = (post: any) => {
    const reactions: { [key: string]: number } = {};
    if (post.all_reactions) {
        const parts = post.all_reactions.split(',');
        parts.forEach((p: string) => {
            const [emoji, count] = p.split(':');
            if (emoji && count) {
                reactions[emoji] = parseInt(count, 10);
            }
        });
    }
    return {
        ...post,
        reactions,
        my_reaction: post.my_reaction || null,
        // cleanup raw field
        all_reactions: undefined
    };
};

export async function createPost(title: string | null, content: string, userId: number, imageIds: number[] = [], parentId: number | null = null): Promise<number> {
    const postId = await postRepository.createPost(title, content, userId, parentId);
    if (imageIds.length > 0) {
        await imageRepository.linkImagesToPost(imageIds, postId);
    }
    
    // Notification Logic: Reply
    if (parentId) {
        // Fetch parent post to identify the author
        // We use getPostById (but avoid recursion issues if any, simple get is fine)
        const parentPost = await postRepository.getPostById(parentId, userId); 
        if (parentPost && parentPost.user_id !== userId) {
            await notificationService.createNotification(parentPost.user_id, userId, 'reply', postId);
        }
    }

    return postId;
}

export async function getAllPosts(currentUserId: number = 0, limit: number = 10, offset: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    const posts = await postRepository.getAllPosts(currentUserId, limit, offset);
    return posts.map(parseReactions);
}

export async function getRecentPosts(): Promise<PostWithUser[]> {
    return await postRepository.getRecentPosts();
}

export async function getPostById(postId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] }) | null> {
    const post = await postRepository.getPostById(postId, currentUserId);
    if (!post) return null;
    return parseReactions(post);
}

export async function getReplies(postId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    const posts = await postRepository.getReplies(postId, currentUserId);
    return posts.map(parseReactions);
}

export async function toggleLike(postId: number, userId: number): Promise<boolean> {
    const isLiked = await postRepository.toggleLike(postId, userId);
    
    if (isLiked) {
        const post = await postRepository.getPostById(postId, userId);
        if (post && post.user_id !== userId) {
             await notificationService.createNotification(post.user_id, userId, 'like', postId);
        }
    }

    return isLiked;
}

export async function toggleReaction(postId: number, userId: number, reaction: string): Promise<string | null> {
    return postRepository.toggleReaction(postId, userId, reaction);
}

export async function updatePostById(postId: number, title: string, content: string): Promise<number> {
    return await postRepository.updatePostById(postId, title, content);
}

export async function getPostsByUserId(userId: number, currentUserId: number = 0): Promise<(PostWithUser & { images: any[] })[]> {
    const posts = await postRepository.getPostsByUserId(userId, currentUserId);
    return posts.map(parseReactions);
}

export async function deletePostById(postId: number): Promise<{ message: string } | null> {
    return await postRepository.deletePostById(postId);
}
