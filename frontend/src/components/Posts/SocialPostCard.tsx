'use client';

import { PostWithUser } from '@/api/post.api';
import { useState } from 'react';
import css from '@/styles/components/posts/socialPostCard.module.scss';
import { useRouter } from 'next/navigation';
import { postApi } from '@/api/post.api';
import Link from 'next/link';
import HeartIcon from '../Icons/HeartIcon';
import CommentIcon from '../Icons/CommentIcon';
import ReplyIcon from '../Icons/ReplyIcon';

interface SocialPostCardProps {
    post: PostWithUser;
}

export default function SocialPostCard({ post }: SocialPostCardProps) {
    const router = useRouter();
    // Social State
    const [isLiked, setIsLiked] = useState<boolean>(!!post.is_liked_by_me);
    const [likeCount, setLikeCount] = useState<number>(post.like_count || 0);
    const [isLikeAnimating, setIsLikeAnimating] = useState(false);

    // Expand/Reply State
    const [isExpanded, setIsExpanded] = useState(false);
    const [isReplying, setIsReplying] = useState(false);
    const [replies, setReplies] = useState<PostWithUser[]>([]);
    const [replyContent, setReplyContent] = useState('');
    const [loadingReplies, setLoadingReplies] = useState(false);

    const handleLike = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isLikeAnimating) return;
        setIsLikeAnimating(true);

        const newIsLiked = !isLiked;
        setIsLiked(newIsLiked);
        setLikeCount(prev => newIsLiked ? prev + 1 : prev - 1);

        try {
            await postApi.toggleLike(post.post_id);
        } catch (err) {
            // Revert on error
            setIsLiked(!newIsLiked);
            setLikeCount(prev => !newIsLiked ? prev + 1 : prev - 1);
        } finally {
            setTimeout(() => setIsLikeAnimating(false), 300);
        }
    };


    const loadRepliesIfNeeded = async () => {
        if (replies.length === 0) {
            setLoadingReplies(true);
            try {
                const data = await postApi.getReplies(post.post_id);
                setReplies(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoadingReplies(false);
            }
        }
    };

    const toggleReplies = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isExpanded) {
            setIsExpanded(false);
            return;
        }

        setIsExpanded(true);
        await loadRepliesIfNeeded();
    };

    const handleReplyClick = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsReplying(true);
        if (!isExpanded) {
            setIsExpanded(true);
            await loadRepliesIfNeeded();
        }
    }

    const handleReplySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!replyContent.trim()) return;

        try {
            await postApi.createPost('', replyContent, [], post.post_id);
            setReplyContent('');
            setIsReplying(false); // Close reply form after sending
            const data = await postApi.getReplies(post.post_id);
            setReplies(data);
        } catch (err) {
            console.error(err);
            alert('Impossible de répondre');
        }
    };

    return (
        <article className={css.socialCard}>
            {/* Main Content Clickable Area toggle expansion */}
            <div onClick={toggleReplies}> 
                <div className={css.header}>
                    <h3 className={css.title}>{post.title}</h3>
                    <div className={css.meta}>
                        <span className={css.author}>
                            {post.firstname} {post.lastname}
                        </span>
                        <span className={css.separator}>•</span>
                        <span className={css.date}>
                            {new Date(post.uploaded_at).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                
                <p className={css.content}>{post.content}</p>
            </div>

            <div className={css.actions}>
                <button 
                    className={`${css.actionBtn} ${css.likeBtn} ${isLiked ? css.liked : ''}`}
                    onClick={handleLike}
                >
                    <HeartIcon className={css.icon} fill={isLiked ? "currentColor" : "none"} />
                    {likeCount}
                </button>

                <button 
                    className={`${css.actionBtn} ${css.commentBtn}`}
                    onClick={toggleReplies}
                >
                    <CommentIcon className={css.icon} />
                    {post.reply_count || 0} {isExpanded ? 'Masquer' : 'Voir les commentaires'}
                </button>

                <button 
                    className={`${css.actionBtn} ${css.replyBtn}`}
                    onClick={handleReplyClick}
                >
                    <ReplyIcon className={css.icon} />
                    Répondre
                </button>
            </div>

            {isExpanded && (
                <div className={css.replySection} onClick={(e) => e.stopPropagation()}>
                    {isReplying && (
                        <form className={css.replyForm} onSubmit={handleReplySubmit}>
                            <textarea 
                                className={css.replyInput}
                                placeholder="Écrire une réponse..."
                                value={replyContent}
                                onClick={(e) => e.stopPropagation()} 
                                onChange={(e) => setReplyContent(e.target.value)}
                                autoFocus
                            />
                            <button type="submit" className={css.actionBtn}>Envoyer</button>
                        </form>
                    )}

                    <div className={css.repliesList}>
                        {loadingReplies && <p>Chargement...</p>}
                        {!loadingReplies && replies.map(reply => (
                            <SocialPostCard key={reply.post_id} post={reply} />
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}
