"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.login = exports.register = exports.loginValidation = exports.registerValidation = void 0;
const express_validator_1 = require("express-validator");
const auth_service_1 = require("../services/auth.service");
const response_1 = require("../utils/response");
exports.registerValidation = [
    (0, express_validator_1.body)('email').isEmail().normalizeEmail().withMessage('Invalid email address'),
    (0, express_validator_1.body)('username').isLength({ min: 3, max: 30 }).trim().withMessage('Username must be 3-30 characters'),
    (0, express_validator_1.body)('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    (0, express_validator_1.body)('fullName').notEmpty().trim().withMessage('Full name is required'),
];
exports.loginValidation = [
    (0, express_validator_1.body)('email').isEmail().normalizeEmail().withMessage('Invalid email address'),
    (0, express_validator_1.body)('password').notEmpty().withMessage('Password is required'),
];
const register = async (req, res, next) => {
    try {
        const { email, username, password, fullName } = req.body;
        const result = await auth_service_1.authService.register({
            email,
            username,
            password,
            fullName,
        });
        return (0, response_1.successResponse)(res, result, 'User registered successfully', 201);
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await auth_service_1.authService.login({ email, password });
        return (0, response_1.successResponse)(res, result, 'Login successful');
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
const getProfile = async (req, res, next) => {
    try {
        if (!req.user) {
            return (0, response_1.successResponse)(res, null, 'User not authenticated', 401);
        }
        const user = await auth_service_1.authService.getUserById(req.user.userId);
        return (0, response_1.successResponse)(res, { user }, 'Profile retrieved successfully');
    }
    catch (error) {
        next(error);
    }
};
exports.getProfile = getProfile;
//# sourceMappingURL=auth.controller.js.map