
import { getPostById } from '../repositories/postRepository';

async function testFetch() {
    console.log('Testing getPostById(6, 0)...');
    try {
        const post = await getPostById(6, 0);
        console.log('Result Object:', post);
        console.log('Result JSON:', JSON.stringify(post, null, 2));
    } catch (error) {
        console.error('CRASH:', error);
    } finally {
        process.exit();
    }
}

testFetch();
