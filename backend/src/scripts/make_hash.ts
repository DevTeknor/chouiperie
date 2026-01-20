
import { hashPassword } from '../services/userService';
import fs from 'fs';
import path from 'path';

async function main() {
    const hash = await hashPassword('root');
    const outputPath = path.resolve(__dirname, '../../hash.txt');
    fs.writeFileSync(outputPath, hash);
    console.log('Hash written to', outputPath);
}

main().catch(console.error);
