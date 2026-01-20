import db from '../db';
import { RowDataPacket } from 'mysql2';

export interface CommunityStats {
  members: number;
  topics: number;
  messages: number;
  reactions: number;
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
