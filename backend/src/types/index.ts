import { RowDataPacket, ResultSetHeader } from "mysql2";
export { RowDataPacket, ResultSetHeader };

export interface Role extends RowDataPacket {
  role_id: number;
  name: string;
  level: number;
}

export interface User extends RowDataPacket {
  user_id: number;
  firstname: string | null;
  lastname: string | null;
  email: string;
  password?: string;
  role_id: number;
  // Joins
  role?: string;
  level?: number;
}

export interface Post extends RowDataPacket {
  post_id: number;
  title: string;
  content: string;
  uploaded_at: Date;
  user_id: number;
  parent_id?: number | null;
  reply_count?: number;
  like_count?: number;
  is_liked_by_me?: boolean;
}

export interface AgReport extends RowDataPacket {
  report_id: number;
  name: string;
  file_url: string;
  uploaded_at: Date;
  user_id: number;
}

export interface Event extends RowDataPacket {
  event_id: number;
  title: string;
  created_at: Date;
  expires_at: Date | null;
  visibility_level: number;
  edit_level: number;
  is_anonymous: boolean;
  user_id: number;
}

export interface ImageEntity extends RowDataPacket {
  image_id: number;
  image_url: string;
  post_id: number | null;
  description: string | null;
  uploaded_at: Date;
  user_id: number;
}

export interface Poll extends RowDataPacket {
  poll_id: number;
  question: string;
  event_id: number;
}

export interface Announcement extends RowDataPacket {
  announcement_id: number;
  content: string;
  event_id: number;
}

export interface PollOption extends RowDataPacket {
  poll_option_id: number;
  option_text: string;
  vote_count: number;
  poll_id: number;
}

// Generic result types for mutations
export interface OkPacket extends ResultSetHeader {}
