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
exports.updatePostById = updatePostById;
exports.deletePostById = deletePostById;
const postRepository = __importStar(require("../repositories/postRepository"));
const imageRepository = __importStar(require("../repositories/imageRepository"));
async function createPost(title, content, userId, imageIds = []) {
    const postId = await postRepository.createPost(title, content, userId);
    if (imageIds.length > 0) {
        await imageRepository.linkImagesToPost(imageIds, postId);
    }
    return postId;
}
async function getAllPosts() {
    return await postRepository.getAllPosts();
}
async function getRecentPosts() {
    return await postRepository.getRecentPosts();
}
async function getPostById(postId) {
    return await postRepository.getPostById(postId);
}
async function updatePostById(postId, title, content) {
    return await postRepository.updatePostById(postId, title, content);
}
async function deletePostById(postId) {
    return await postRepository.deletePostById(postId);
}
