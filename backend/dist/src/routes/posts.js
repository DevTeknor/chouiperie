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
const express_1 = __importDefault(require("express"));
const postController = __importStar(require("../controllers/postController"));
const auth_1 = require("../middlewares/auth");
const validation_1 = require("../middlewares/validation");
const post_1 = require("../validators/post");
const router = express_1.default.Router();
// POST /api/posts/create
router.post('/create', auth_1.verifyTokenOnly, post_1.createPostValidation, validation_1.validate, postController.createPost);
// GET /api/posts/all
router.get('/all', auth_1.verifyTokenOptional, postController.getAllPosts);
router.get('/recent', auth_1.verifyTokenOptional, postController.getRecentPosts);
router.get('/:id', auth_1.verifyTokenOptional, postController.getPostById);
router.get('/:id/replies', auth_1.verifyTokenOptional, postController.getReplies);
router.post('/:id/like', auth_1.verifyTokenOnly, postController.toggleLike);
router.put('/:id', auth_1.verifyTokenOnly, post_1.updatePostValidation, validation_1.validate, postController.updatePostById);
router.delete('/:id', auth_1.verifyTokenOnly, postController.deletePostById);
exports.default = router;
