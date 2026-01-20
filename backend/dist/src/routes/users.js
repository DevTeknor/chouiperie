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
const usersController = __importStar(require("../controllers/userController"));
const auth_1 = __importDefault(require("../middlewares/auth"));
const validation_1 = require("../middlewares/validation");
const user_1 = require("../validators/user");
const router = express_1.default.Router();
// GET /api/users/me
router.get('/me', auth_1.default, usersController.getCurrentUser);
// GET /api/users/all
router.get('/all', auth_1.default, usersController.getAllUsers);
// GET /api/users/:id/profile
router.get('/:id/profile', auth_1.default, usersController.getProfile);
// GET /api/users/:id
router.get('/:id', auth_1.default, usersController.getUserById);
// POST /api/users/create
router.post('/create', auth_1.default, usersController.createUser);
// PUT /api/users/:id
router.put('/:id', auth_1.default, user_1.updateUserValidation, validation_1.validate, usersController.updateUserById);
// DELETE /api/users/:id
router.delete('/:id', auth_1.default, usersController.deleteUserById);
exports.default = router;
