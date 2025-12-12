"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const express_validator_1 = require("express-validator");
const errors_1 = require("../utils/errors");
const validate = (validations) => {
    return async (req, res, next) => {
        await Promise.all(validations.map((validation) => validation.run(req)));
        const errors = (0, express_validator_1.validationResult)(req);
        if (errors.isEmpty()) {
            return next();
        }
        const extractedErrors = errors.array().map((err) => ({
            field: err.type === 'field' ? err.path : undefined,
            message: err.msg,
        }));
        throw new errors_1.ValidationError(JSON.stringify(extractedErrors));
    };
};
exports.validate = validate;
//# sourceMappingURL=validation.middleware.js.map