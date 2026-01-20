"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = createPost;
exports.getAllPosts = getAllPosts;
exports.getRecentPosts = getRecentPosts;
exports.getPostById = getPostById;
exports.getReplies = getReplies;
exports.toggleLike = toggleLike;
exports.updatePostById = updatePostById;
exports.getPostsByUserId = getPostsByUserId;
exports.deletePostById = deletePostById;
const postRepository = __importStar(require("../repositories/postRepository"));
const imageRepository = __importStar(require("../repositories/imageRepository"));
const notificationService = __importStar(require("./notificationService"));
async function createPost(title, content, userId, imageIds = [], parentId = null) {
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
async function getAllPosts(currentUserId = 0) {
    return await postRepository.getAllPosts(currentUserId);
}
async function getRecentPosts() {
    return await postRepository.getRecentPosts();
}
async function getPostById(postId, currentUserId = 0) {
    return await postRepository.getPostById(postId, currentUserId);
}
async function getReplies(postId, currentUserId = 0) {
    return await postRepository.getReplies(postId, currentUserId);
}
async function toggleLike(postId, userId) {
    const isLiked = await postRepository.toggleLike(postId, userId);
    if (isLiked) {
        const post = await postRepository.getPostById(postId, userId);
        if (post && post.user_id !== userId) {
            await notificationService.createNotification(post.user_id, userId, 'like', postId);
        }
    }
    return isLiked;
}
async function updatePostById(postId, title, content) {
    return await postRepository.updatePostById(postId, title, content);
}
async function getPostsByUserId(userId, currentUserId = 0) {
    return await postRepository.getPostsByUserId(userId, currentUserId);
}
async function deletePostById(postId) {
    return await postRepository.deletePostById(postId);
}
