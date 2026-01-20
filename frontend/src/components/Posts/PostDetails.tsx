'use client';

import css from '@/styles/pages/postPage.module.scss';
import CustomButton from '@/components/Buttons/CustomButton';
import { useState } from 'react';
import ImageViewer from '@/components/Images/ImageViewer';
import SocialPostCard from './SocialPostCard';
import { useEffect } from 'react';
import { ImageWithTags } from '@/api/image.api';
import { PostWithUser, postApi } from '@/api/post.api';

interface PostDetailsProps {
    post: PostWithUser & { images?: any[] };
}

export default function PostDetails({ post }: PostDetailsProps) {
    const [viewerIndex, setViewerIndex] = useState<number | null>(null);
    const [replies, setReplies] = useState<PostWithUser[]>([]);
    const [replyContent, setReplyContent] = useState('');
    const [isLiked, setIsLiked] = useState<boolean>(!!post.is_liked_by_me);
    const [likeCount, setLikeCount] = useState<number>(post.like_count || 0);

    // Fetch replies on mount
    useEffect(() => {
        postApi.getReplies(post.post_id).then(setReplies).catch(console.error);
    }, [post.post_id]);

    const handleLike = async () => {
        const newIsLiked = !isLiked;
        setIsLiked(newIsLiked);
        setLikeCount(prev => newIsLiked ? prev + 1 : prev - 1);
        try {
            await postApi.toggleLike(post.post_id);
        } catch {
            setIsLiked(!newIsLiked);
            setLikeCount(prev => !newIsLiked ? prev + 1 : prev - 1);
        }
    };

    const handleReplySubmit = async () => {
        if (!replyContent.trim()) return;
        try {
            await postApi.createPost('', replyContent, [], post.post_id);
            setReplyContent('');
            const updatedReplies = await postApi.getReplies(post.post_id);
            setReplies(updatedReplies);
        } catch (err) {
            console.error(err);
            alert('Erreur lors de l\'envoi de la réponse');
        }
    };

    const images = post.images || [];

    return (
        <main className={css.postPage}>
             <div className={css.headerRow}>
                <CustomButton
                    link="/forum"
                    textColor="txt-dark-red"
                    background="bg-white"
                    className={css.backBtn}
                >
                    ← Retour
                </CustomButton>
                <h2>Discussion</h2>
                <div style={{ width: '100px' }}></div>
            </div>

            <article className={css.mainPost}>
                <div className={css.userMeta}>
                    <span className={css.author}>{post.firstname} {post.lastname}</span>
                    <span className={css.date}>{new Date(post.uploaded_at).toLocaleDateString()}</span>
                </div>
                
                <p className={css.content}>{post.content}</p>

                {images.length > 0 && (
                    <div className={css.attachments}>
                        <div className={css.previewGrid}>
                            {images.map((img, idx) => (
                                <figure key={img.image_id} onClick={() => setViewerIndex(idx)}>
                                    <img src={img.image_url} alt={img.description} />
                                </figure>
                            ))}
                        </div>
                    </div>
                )}

                <div className={css.actions}>
                    <button 
                        className={`${css.actionBtn} ${isLiked ? css.liked : ''}`}
                        onClick={handleLike}
                    >
                        {isLiked ? '❤️' : '🤍'} {likeCount}
                    </button>
                    <span>💬 {replies.length} réponses</span>
                </div>
            </article>

            <section className={css.replySection}>
                <div className={css.replyForm}>
                    <textarea 
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        placeholder="Votre réponse..."
                        className={css.replyInput}
                    />
                    <CustomButton onClick={handleReplySubmit} background="bg-dark-red" textColor="txt-white">
                        Répondre
                    </CustomButton>
                </div>

                <div className={css.repliesList}>
                    {replies.map(reply => (
                        <SocialPostCard key={reply.post_id} post={reply} />
                    ))}
                </div>
            </section>

            {viewerIndex !== null && (
                <ImageViewer
                    images={images.map((img: any) => ({
                        ...img,
                        tags: img.tags || [],
                        post_id: post.post_id,
                        // Ensure required fields exist for ImageWithTags
                        uploaded_at: img.uploaded_at || new Date().toISOString(),
                        user_id: img.user_id || post.user_id
                    }))}
                    startIndex={viewerIndex}
                    onClose={() => setViewerIndex(null)}
                />
            )}
        </main>
    );
}
