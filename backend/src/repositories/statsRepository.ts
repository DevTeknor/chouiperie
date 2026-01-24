import db from '../db';
import { RowDataPacket } from 'mysql2';

export interface CommunityStats {
  members: number;
  topics: number;
  messages: number;
  reactions: number;
}

export interface UserStats {
    postsCount: number;
    imagesCount: number;
    documentsCount: number;
}

export async function getCommunityStats(): Promise<CommunityStats> {
  try {
    const [membersResult] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM users');
    const [topicsResult] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM posts WHERE parent_id IS NULL');
    const [messagesResult] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM posts');
    const [reactionsResult] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM post_reactions');

    return {
      members: membersResult[0].count,
      topics: topicsResult[0].count,
      messages: messagesResult[0].count,
      reactions: reactionsResult[0].count
    };
  } catch (error) {
    console.error('Error fetching community stats:', error);
    throw error;
  }
}


export async function getUserStats(userId: number): Promise<UserStats> {
    try {
        const [posts] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM posts WHERE user_id = ?', [userId]);
        const [images] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM images WHERE user_id = ?', [userId]);
        const [documents] = await db.query<RowDataPacket[]>('SELECT COUNT(*) as count FROM documents WHERE user_id = ?', [userId]);

        return {
            postsCount: posts[0].count,
            imagesCount: images[0].count,
            documentsCount: documents[0].count
        };
    } catch (error) {
        console.error('Error fetching user stats:', error);
        throw error;
    }
}

