'use client';

import { PostWithUser } from '@/api/post.api';
import { useState, useRef, useEffect } from 'react';
import css from '@/styles/components/posts/socialPostCard.module.scss';
import { useRouter } from 'next/navigation';
import { postApi } from '@/api/post.api';
import Link from 'next/link';
import { apiUrl } from '@/lib/api';
import { fetchWithAuth } from '@/lib/apiClient';
import HeartIcon from '../Icons/HeartIcon';
import CommentIcon from '../Icons/CommentIcon';
import ReplyIcon from '../Icons/ReplyIcon';
import PostImages from './PostImages';
import SvgDotsHorizontal from '../Icons/SvgDotsHorizontal';
import { useAuth } from '@/context/AuthContext';
import { useForum } from '@/context/ForumContext';

interface SocialPostCardProps {
    post: PostWithUser;
    onDelete?: (postId: number) => void;
}

export default function SocialPostCard({ post, onDelete }: SocialPostCardProps) {
    const router = useRouter();
    const { user } = useAuth();
    // Optional usage of ForumContext, wrapped in try/catch or conditional check if used outside provider
    // But SocialPostCard IS inside provider now.
    const { refreshStats } = useForum();
    
    // Social State
    const [isLiked, setIsLiked] = useState<boolean>(!!post.is_liked_by_me);
    const [likeCount, setLikeCount] = useState<number>(post.like_count || 0);
    const [replyCount, setReplyCount] = useState<number>(post.reply_count || 0);
    const [isLikeAnimating, setIsLikeAnimating] = useState(false);

    // Reaction State
    const [reactions, setReactions] = useState<{ [key: string]: number }>(post.reactions || {});
    const [myReaction, setMyReaction] = useState<string | null>(post.my_reaction || null);
    const [showReactionPopover, setShowReactionPopover] = useState(false);
    const EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '😡', '👏', '🎉', '🚀', '💯'];

    // Expand/Reply State
    const [isExpanded, setIsExpanded] = useState(false);
    const [isReplying, setIsReplying] = useState(false);
    const [replies, setReplies] = useState<PostWithUser[]>([]);
    const [replyContent, setReplyContent] = useState('');
    const [replyFiles, setReplyFiles] = useState<File[]>([]);
    const [isUploadingReply, setIsUploadingReply] = useState(false);
    const replyFileInputRef = useRef<HTMLInputElement>(null);
    const [loadingReplies, setLoadingReplies] = useState(false);

    // Edit/Delete State
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(post.content);
    const [displayContent, setDisplayContent] = useState(post.content);
    const menuRef = useRef<HTMLDivElement>(null);

    const isOwner = user?.userId === post.user_id;
    const isAdmin = user?.role === 'admin';
    const canManage = isOwner || isAdmin;

    // Click outside to close menu and popover
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
            // Close popover if clicked outside
            const target = event.target as HTMLElement;
            if (!target.closest(`.${css.reactionWrapper}`)) {
                setShowReactionPopover(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleReaction = async (emoji: string) => {
        // Optimistic update
        const oldMyReaction = myReaction;
        const oldReactions = { ...reactions };
        
        let newMyReaction = myReaction === emoji ? null : emoji;
        setMyReaction(newMyReaction);
        setShowReactionPopover(false);

        const newReactions = { ...reactions };
        if (oldMyReaction) {
            newReactions[oldMyReaction] = Math.max(0, (newReactions[oldMyReaction] || 0) - 1);
            if (newReactions[oldMyReaction] === 0) delete newReactions[oldMyReaction];
        }
        
        if (newMyReaction) {
            newReactions[newMyReaction] = (newReactions[newMyReaction] || 0) + 1;
        }
        setReactions(newReactions);

        try {
            await postApi.toggleReaction(post.post_id, emoji);
        } catch (e) {
            console.error(e);
            setMyReaction(oldMyReaction);
            setReactions(oldReactions);
        }
    };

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

    const handleReplyFilesChange = (fileList: FileList | null) => {
        if (!fileList) return;
        setReplyFiles(prev => [...prev, ...Array.from(fileList)]);
    };

    const removeReplyFile = (index: number) => {
        setReplyFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleReplySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!replyContent.trim()) return;

        setIsUploadingReply(true);
        try {
            let imageIds: number[] = [];

            // Upload images first if any
            if (replyFiles.length > 0) {
                const form = new FormData();
                replyFiles.forEach(f => form.append('images', f));
                const meta = replyFiles.map(() => ({ description: '', tags: [] }));
                form.append('meta', JSON.stringify(meta));

                const res = await fetchWithAuth(apiUrl('/api/images/upload'), {
                    method: 'POST',
                    body: form,
                });

                if (!res.ok) throw new Error('Failed to upload images');
                const data = await res.json();
                imageIds = data.items.map((item: any) => item.image_id);
            }

            await postApi.createPost(null, replyContent, imageIds, post.post_id);
            
            setReplyContent('');
            setReplyFiles([]);
            setIsReplying(false); 
            const data = await postApi.getReplies(post.post_id);
            setReplies(data);
            setReplyCount(prev => prev + 1);
            refreshStats(); // Update global stats
        } catch (err) {
            console.error(err);
            alert('Impossible de répondre');
        } finally {
            setIsUploadingReply(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) return;
        try {
            await postApi.deletePost(post.post_id);
            if (onDelete) {
                onDelete(post.post_id);
            } else {
                window.location.reload(); 
            }
        } catch (err) {
            alert('Erreur lors de la suppression');
        }
    };

    const handleEditSubmit = async () => {
        try {
            await postApi.updatePost(post.post_id, post.title, editContent);
            setDisplayContent(editContent);
            setIsEditing(false);
        } catch (err) {
            alert('Erreur lors de la modification');
        }
    };

    // Callback when a child reply is deleted
    const handleChildDelete = (childId: number) => {
        setReplies(prev => prev.filter(r => r.post_id !== childId));
    };

    const isReply = !!post.parent_id;

    const MetaInfo = (
        <div className={css.meta}>
            <span className={css.author}>
                <Link href={`/profile/${post.user_id}`} onClick={(e) => e.stopPropagation()} className={css.authorLink}>
                    {post.firstname} {post.lastname}
                </Link>
            </span>
            <span className={css.separator}>•</span>
            <span className={css.date}>
                {new Date(post.uploaded_at).toLocaleDateString()}
            </span>
        </div>
    );

    return (
        <article className={css.socialCard}>
            {/* Main Content Clickable Area toggle expansion */}
            <div onClick={toggleReplies} style={{position: 'relative'}}> 
                <div className={css.header}>
                    {isReply ? MetaInfo : <h3 className={css.title}>{post.title}</h3>}
                    
                    <div className={css.headerRight}>
                        {!isReply && MetaInfo}

                        {canManage && (
                             <div className={css.menuWrapper} ref={menuRef} onClick={(e) => e.stopPropagation()}>
                                <button 
                                    className={css.menuTrigger}
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    aria-label="Options"
                                >
                                    <SvgDotsHorizontal />
                                </button>
                                {isMenuOpen && (
                                    <div className={css.menuDropdown}>
                                        <button onClick={() => { setIsEditing(true); setIsMenuOpen(false); }}>Modifier</button>
                                        <button onClick={handleDelete} className={css.deleteBtn}>Supprimer</button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                
                {isEditing ? (
                    <div className={css.editMode} onClick={(e) => e.stopPropagation()}>
                        <textarea 
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className={css.editInput}
                        />
                        <div className={css.editActions}>
                            <button onClick={handleEditSubmit} className={css.saveBtn}>Enregistrer</button>
                            <button onClick={() => setIsEditing(false)} className={css.cancelBtn}>Annuler</button>
                        </div>
                    </div>
                ) : (
                    <p className={css.content}>{displayContent}</p>
                )}

                {post.images && post.images.length > 0 && (
                    <PostImages images={post.images} />
                )}
            </div>

            {/* Reaction Chips */}
            {Object.keys(reactions).length > 0 && (
                <div className={css.reactionChips}>
                    {Object.entries(reactions).map(([emoji, count]) => (
                        <div 
                            key={emoji} 
                            className={`${css.reactionChip} ${myReaction === emoji ? css.hasMyReaction : ''}`}
                            title={myReaction === emoji ? 'Vous avez réagi' : ''}
                        >
                            <span>{emoji}</span>
                            <span>{count}</span>
                        </div>
                    ))}
                </div>
            )}

            <div className={`${css.actions} ${post.images && post.images.length > 0 ? css.noBorder : ''}`}>
                <button 
                    className={`${css.actionBtn} ${css.likeBtn} ${isLiked ? css.liked : ''}`}
                    onClick={handleLike}
                >
                    <HeartIcon className={css.icon} fill={isLiked ? "currentColor" : "none"} />
                    {likeCount}
                </button>

                {/* Reaction Button (Smile) */}
                <div className={css.reactionWrapper} onClick={(e) => e.stopPropagation()}>
                    <button 
                        className={`${css.actionBtn} ${css.reactionBtn}`}
                        onClick={() => setShowReactionPopover(!showReactionPopover)}
                        style={{ color: myReaction ? 'var(--peach)' : undefined }}
                    >
                        {myReaction || (
                            <svg className={css.icon} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                                <line x1="9" y1="9" x2="9.01" y2="9"></line>
                                <line x1="15" y1="9" x2="15.01" y2="9"></line>
                            </svg>
                        )}
                    </button>

                    {showReactionPopover && (
                        <div className={css.reactionPopover}>
                            {EMOJIS.map(emoji => (
                                <button 
                                    key={emoji} 
                                    onClick={() => handleReaction(emoji)}
                                    className={myReaction === emoji ? css.active : ''}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button 
                    className={`${css.actionBtn} ${css.commentBtn}`}
                    onClick={toggleReplies}
                >
                    <CommentIcon className={css.icon} />
                    {replyCount} {isExpanded ? 'Masquer' : 'Voir les commentaires'}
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
                            <button type="submit" className={css.actionBtn} disabled={isUploadingReply}>
                                {isUploadingReply ? 'Envoi...' : 'Envoyer'}
                            </button>
                            
                            <div className={css.replyActions}>
                                <button 
                                    type="button" 
                                    className={css.addImageBtn}
                                    onClick={() => replyFileInputRef.current?.click()}
                                    title="Ajouter des images"
                                >
                                    📷
                                </button>
                                <input 
                                    type="file" 
                                    hidden 
                                    ref={replyFileInputRef} 
                                    multiple 
                                    accept="image/*"
                                    onChange={e => handleReplyFilesChange(e.target.files)}
                                />
                            </div>

                            {replyFiles.length > 0 && (
                                <div className={css.previewStrip}>
                                    {replyFiles.map((file, i) => (
                                        <div key={i} className={css.thumb} style={{position: 'relative', display: 'inline-block', margin: '5px'}}>
                                            <img src={URL.createObjectURL(file)} alt="" style={{height: '50px', borderRadius: '4px'}} />
                                            <span 
                                                onClick={() => removeReplyFile(i)}
                                                style={{
                                                    position: 'absolute', top: -5, right: -5, 
                                                    background: 'rgba(0,0,0,0.7)', color: 'white', 
                                                    borderRadius: '50%', width: '18px', height: '18px', 
                                                    textAlign: 'center', lineHeight: '16px', cursor: 'pointer', fontSize: '12px'
                                                }}
                                            >
                                                ×
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </form>
                    )}

                    <div className={css.repliesList}>
                        {loadingReplies && <p>Chargement...</p>}
                        {!loadingReplies && replies.map(reply => (
                            <SocialPostCard key={reply.post_id} post={reply} onDelete={handleChildDelete} />
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}
