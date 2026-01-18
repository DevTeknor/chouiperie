import homeCss from '@/styles/pages/homePage.module.scss';
import RecentPosts from '@/components/Posts/RecentPosts';
import { cookies } from 'next/headers';
import { PostWithUser } from '@/api/post.api';

async function getPosts(token?: string): Promise<PostWithUser[]> {
    try {
        const headers: Record<string, string> = {};
        if (token) {
            headers['Cookie'] = `accessToken=${token}`;
        }
        
        // Use internal Docker/Localhost URL for SSR
        // If in docker ecosystem, localhost:5000 might refer to the container itself if not using network mode host?
        // But here we are on the same machine or valid internal network.
        // We use the env var or fallback.
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
        
        const res = await fetch(`${baseUrl}/api/posts/all`, {
            headers,
            cache: 'no-store', // Always fetch fresh data
        });

        if (!res.ok) return [];
        return res.json();
    } catch (err) {
        console.error('Error fetching posts SSR:', err);
        return [];
    }
}

export default async function RootPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;
    const posts = await getPosts(token);

    return (
        <main className={homeCss.homePage}>
            <img src="/famille-view.jpg" alt="photo de famille" />
            <h2>Dernierement...</h2>
            <RecentPosts initialPosts={posts} />
        </main>
    );
}
