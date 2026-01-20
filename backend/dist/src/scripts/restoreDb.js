"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promise_1 = __importDefault(require("mysql2/promise"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const userService = __importStar(require("../services/userService"));
// Load env
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../.env') });
async function restoreDb() {
    console.log('Starting DB Restore...');
    const initSqlPath = path_1.default.resolve('C:\\Users\\gaelc\\Desktop\\chouiperie-antigravity\\db\\init.sql');
    if (!fs_1.default.existsSync(initSqlPath)) {
        console.error('init.sql not found!');
        process.exit(1);
    }
    const sqlContent = fs_1.default.readFileSync(initSqlPath, 'utf-8');
    // Connect WITHOUT database selected
    const connection = await promise_1.default.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true // Allow executing the whole file at once if possible
    });
    try {
        console.log('Connected to MySQL.');
        // Execute the whole script at once using multipleStatements support
        // This handles DROP, CREATE, USE properly in sequence.
        console.log('Executing init.sql...');
        await connection.query(sqlContent);
        console.log('init.sql executed successfully.');
        // Now we need to set the admin password to 'root' because init.sql uses a legacy hash
        // We need to use our userService (which uses the pool).
        // BUT the pool might be invalid if it was connected to the dropped DB.
        // We should wait or rely on a new connection. 
        // userService imports '../db' which creates the pool on module load.
        // Since we are running this as a script, it loaded once. 
        // It might need valid connection.
        // Let's close the restoration connection first.
        await connection.end();
        console.log('Updating Admin Password...');
        // We can just use the pool now, it handles reconnection usually.
        // We need to import userService dynamically or rely on retries?
        // Let's try direct update.
        // We might need to wait a bit for DB to be ready?
        const adminEmail = 'gael@admin.com';
        // We can't use userService easily if the pool is confused. 
        // But let's try.
        // Re-import db to ensure it connects to the new DB?
        // Actually, we can just run the Seed logic here manually or call the function.
        await userService.updateUserById(1, // Assuming ID 1 is Admin as per init.sql
        'Gaël', 'Admin', 'gael@admin.com', 'root', 1);
        console.log('Admin password reset to root.');
    }
    catch (error) {
        console.error('Restore Failed:', error);
        process.exit(1);
    }
    process.exit(0);
}
restoreDb();
