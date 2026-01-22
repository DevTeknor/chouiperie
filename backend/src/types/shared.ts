export interface Role {
    role_id: number;
    name: string;
    level: number;
}

export interface User {
    user_id: number;
    firstname: string | null;
    lastname: string | null;
    email: string;
    // password is omitted from shared type often, but kept here for compatibility if needed, 
    // though ideally frontend shouldn't see it. 
    // The original type had it optional? No, string.
    password?: string;
    role_id: number;
    // Profile Fields
    bio?: string | null;
    location?: string | null;
    avatar_url?: string | null;
    banner_url?: string | null;
    username?: string | null;
    // Joins
    role?: string;
    level?: number;
}

export interface Post {
    post_id: number;
    title: string;
    content: string;
    uploaded_at: string | Date; // Frontend receives string (ISO), Backend has Date. Union type helps.
    user_id: number;
    parent_id?: number | null;
    reply_count?: number;
    like_count?: number;
    is_liked_by_me?: boolean;
}

export interface AgReport {
    report_id: number;
    name: string;
    file_url: string;
    uploaded_at: string | Date;
    user_id: number;
}

export interface Event {
    event_id: number;
    title: string;
    created_at: string | Date;
    expires_at: string | Date | null;
    visibility_level: number;
    edit_level: number;
    is_anonymous: boolean;
    user_id: number;
}

export interface ImageEntity {
    image_id: number;
    title: string | null;
    image_url: string;
    post_id: number | null;
    description: string | null;
    uploaded_at: string | Date;
    user_id: number;
    reactions?: { [key: string]: number };
    my_reaction?: string | null;
}

export interface Poll {
    poll_id: number;
    question: string;
    event_id: number;
}

export interface Announcement {
    announcement_id: number;
    content: string;
    event_id: number;
}

export interface PollOption {
    poll_option_id: number;
    option_text: string;
    vote_count: number;
    poll_id: number;
}
