import path from 'path';
import fs from 'fs';
import * as imageRepository from '../repositories/imageRepository';

const PUBLIC_BASE_URL =
    process.env.PUBLIC_BASE_URL ||
    `http://localhost:${process.env.PORT || 5000}`;

function getFullUrl(urlData: string | null): string | null {
    if (!urlData) return null;
    if (urlData.startsWith('http')) return urlData; 
    const cleanPath = urlData.startsWith('/') ? urlData : `/${urlData}`;
    return `${PUBLIC_BASE_URL}${cleanPath}`;
}

export interface UploadResult {
    message: string;
    imageId?: number;
    imageUrl?: string | null;
    items?: any[];
}

export async function uploadImage(userId: number, file: Express.Multer.File, body: any): Promise<UploadResult> {
    if (!file) throw new Error('Aucun fichier');

    const description = body?.description || '';
    
    // Path calculation
    // Assumes we are in backend/src/services. Uploads in backend/uploads.
    const relativePath = path
        .relative(path.join(__dirname, '..', '..'), file.path) 
        .replace(/\\/g, '/'); 

    const dbPath = `/${relativePath}`;

    const imageId = await imageRepository.insertImage(dbPath, description, userId);
    
    // Handle specific tag logic if needed for single upload? 
    // The previous implementation seemed to only do simple insert for single upload.
    
    return { message: 'Image uploadée', imageId, imageUrl: getFullUrl(dbPath) };
}

export async function uploadImages(userId: number, files: Express.Multer.File[], meta: any[] = []): Promise<UploadResult> {
    if (!files || files.length === 0) throw new Error('Aucun fichier');

    const results = [];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const description = meta[i]?.description || '';
        const tags = Array.isArray(meta[i]?.tags) ? meta[i].tags : [];

        const relativePath = path
            .relative(path.join(__dirname, '..', '..'), file.path)
            .replace(/\\/g, '/');
        
        const dbPath = `/${relativePath}`;

        const imageId = await imageRepository.insertImage(dbPath, description, userId);

        if (tags.length) {
            for (const tag of tags) {
                const cleanTag = String(tag).trim().toLowerCase();
                if (!cleanTag) continue;
                
                let tagId = await imageRepository.findTagByName(cleanTag);
                if (!tagId) {
                    tagId = await imageRepository.createTag(cleanTag);
                }
                
                await imageRepository.linkImageToTag(imageId, tagId!);
            }
        }

        results.push({
            imageId,
            imageUrl: getFullUrl(dbPath), 
            description,
            tags: tags.map((t: any) => String(t).trim()).filter(Boolean),
        });
    }

    return { message: 'Images uploadées', items: results };
}

export async function getImageStream(imageId: number): Promise<fs.ReadStream> {
    const image = await imageRepository.getImageById(imageId);
    
    if (!image) {
        const err: any = new Error('Not Found');
        err.code = 'NOT_FOUND';
        throw err;
    }

    let relativePath;
    if (image.image_url.startsWith('http')) {
         relativePath = image.image_url.replace(
            `${PUBLIC_BASE_URL}/`,
            ''
        );
    } else {
        relativePath = image.image_url.startsWith('/') ? image.image_url.substring(1) : image.image_url;
    }

    // backend/uploads is 2 levels up from src/services
    const filepath = path.join(__dirname, '..', '..', relativePath);
    
    if (!fs.existsSync(filepath)) {
        const err: any = new Error('Not Found');
        err.code = 'NOT_FOUND';
        throw err;
    }

    return fs.createReadStream(filepath);
}

export async function getRecentImages(limit = 12, offset = 0, filters: any = {}, currentUserId: number = 0) {
    const images = await imageRepository.getRecentImages(limit, offset, filters);
    
    return images.map((img) => {
        // Parse reactions
        // Format: "❤️:123,😂:456"
        const reactionsResult: { [key: string]: number } = {};
        let myReaction = null;

        if (img.all_reactions) {
            const parts = (img.all_reactions as string).split(',');
            parts.forEach(part => {
                const lastSepIndex = part.lastIndexOf(':'); // User ID might be complex? No, int.
                if(lastSepIndex === -1) return;
                
                const emoji = part.substring(0, lastSepIndex);
                const uid = parseInt(part.substring(lastSepIndex + 1));
                
                if (!reactionsResult[emoji]) reactionsResult[emoji] = 0;
                reactionsResult[emoji]++;

                if (uid === currentUserId) {
                    myReaction = emoji;
                }
            });
        }

        return {
            ...img,
            image_url: getFullUrl(img.image_url),
            reactions: reactionsResult,
            my_reaction: myReaction,
            tags: img.tags
                ? String(img.tags)
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                : [],
        };
    });
}

export async function toggleReaction(userId: number, imageId: number, reaction: string): Promise<void> {
    return imageRepository.toggleReaction(userId, imageId, reaction);
}
