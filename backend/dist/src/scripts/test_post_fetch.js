"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const postRepository_1 = require("../repositories/postRepository");
async function testFetch() {
    console.log('Testing getPostById(6, 0)...');
    try {
        const post = await (0, postRepository_1.getPostById)(6, 0);
        console.log('Result Object:', post);
        console.log('Result JSON:', JSON.stringify(post, null, 2));
    }
    catch (error) {
        console.error('CRASH:', error);
    }
    finally {
        process.exit();
    }
}
testFetch();
