"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = __importDefault(require("../db"));
async function testQuery() {
    const query = `
    SELECT 
        p.post_id,
        CONCAT('[', IFNULL(GROUP_CONCAT(DISTINCT 
            JSON_OBJECT(
                'image_id', i.image_id, 
                'image_url', i.image_url,
                'description', i.description
            )
        ), ''), ']') as images
    FROM posts p
    LEFT JOIN images i ON p.post_id = i.post_id
    GROUP BY p.post_id
    LIMIT 1
  `;
    try {
        const [rows] = await db_1.default.query(query);
        console.log('Query Success:', rows);
        process.exit(0);
    }
    catch (error) {
        console.error('Query Failed:', error);
        process.exit(1);
    }
}
testQuery();
