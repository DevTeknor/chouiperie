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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImage = uploadImage;
exports.uploadImages = uploadImages;
exports.getImageStream = getImageStream;
exports.getRecentImages = getRecentImages;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const imageRepository = __importStar(require("../repositories/imageRepository"));
const PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL ||
    `http://localhost:${process.env.PORT || 5000}`;
function getFullUrl(urlData) {
    if (!urlData)
        return null;
    if (urlData.startsWith('http'))
        return urlData;
    const cleanPath = urlData.startsWith('/') ? urlData : `/${urlData}`;
    return `${PUBLIC_BASE_URL}${cleanPath}`;
}
async function uploadImage(userId, file, body) {
    if (!file)
        throw new Error('Aucun fichier');
    const description = body?.description || '';
    // Path calculation
    // Assumes we are in backend/src/services. Uploads in backend/uploads.
    const relativePath = path_1.default
        .relative(path_1.default.join(__dirname, '..', '..'), file.path)
        .replace(/\\/g, '/');
    const dbPath = `/${relativePath}`;
    const imageId = await imageRepository.insertImage(dbPath, description, userId);
    // Handle specific tag logic if needed for single upload? 
    // The previous implementation seemed to only do simple insert for single upload.
    return { message: 'Image uploadée', imageId, imageUrl: getFullUrl(dbPath) };
}
async function uploadImages(userId, files, meta = []) {
    if (!files || files.length === 0)
        throw new Error('Aucun fichier');
    const results = [];
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const description = meta[i]?.description || '';
        const tags = Array.isArray(meta[i]?.tags) ? meta[i].tags : [];
        const relativePath = path_1.default
            .relative(path_1.default.join(__dirname, '..', '..'), file.path)
            .replace(/\\/g, '/');
        const dbPath = `/${relativePath}`;
        const imageId = await imageRepository.insertImage(dbPath, description, userId);
        if (tags.length) {
            for (const tag of tags) {
                const cleanTag = String(tag).trim().toLowerCase();
                if (!cleanTag)
                    continue;
                let tagId = await imageRepository.findTagByName(cleanTag);
                if (!tagId) {
                    tagId = await imageRepository.createTag(cleanTag);
                }
                await imageRepository.linkImageToTag(imageId, tagId);
            }
        }
        results.push({
            imageId,
            imageUrl: getFullUrl(dbPath),
            description,
            tags: tags.map((t) => String(t).trim()).filter(Boolean),
        });
    }
    return { message: 'Images uploadées', items: results };
}
async function getImageStream(imageId) {
    const image = await imageRepository.getImageById(imageId);
    if (!image) {
        const err = new Error('Not Found');
        err.code = 'NOT_FOUND';
        throw err;
    }
    let relativePath;
    if (image.image_url.startsWith('http')) {
        relativePath = image.image_url.replace(`${PUBLIC_BASE_URL}/`, '');
    }
    else {
        relativePath = image.image_url.startsWith('/') ? image.image_url.substring(1) : image.image_url;
    }
    // backend/uploads is 2 levels up from src/services
    const filepath = path_1.default.join(__dirname, '..', '..', relativePath);
    if (!fs_1.default.existsSync(filepath)) {
        const err = new Error('Not Found');
        err.code = 'NOT_FOUND';
        throw err;
    }
    return fs_1.default.createReadStream(filepath);
}
async function getRecentImages(limit = 12, offset = 0, filters = []) {
    const images = await imageRepository.getRecentImages(limit, offset, filters);
    return images.map((img) => ({
        ...img,
        image_url: getFullUrl(img.image_url),
        tags: img.tags
            ? String(img.tags)
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            : [],
    }));
}
