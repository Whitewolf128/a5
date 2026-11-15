// Import the Joi library for data validation
import Joi from "joi";

// Post operation schemas organized by request part
export const postSchemas = {
    // POST /posts - Create new post
    create: {
        body: Joi.object({
            name: Joi.string().required().min(3).max(80),
            capacity: Joi.number().required().integer().min(5).positive(),
            registrationCount: Joi.number().optional().integer().max(100).positive().precision(2).default(0),
            date: Joi.date().required().greater('now'),
            status:  Joi.string().optional().valid("active", "cancelled", "completed").default("active"),
            category:  Joi.string().optional().valid("conference", "workshop", "meetup", "seminar", "general").default("general"),
            content: Joi.string().optional().messages({
                "any.required": "Content is required",
                "string.empty": "Content cannot be empty",
            }),
        }),
    },

    // PUT /posts/:id - Update post
    update: {
        body: Joi.object({
            name: Joi.string().required().min(3).max(80),
            capacity: Joi.number().required().integer().min(5).positive(),
            registrationCount: Joi.number().optional().integer().max(100).positive().precision(2).default(0),
            date: Joi.date().required().greater('now'),
            status: Joi.string().optional().valid("active", "cancelled", "completed").default("active"),
            category: Joi.string().optional().valid("conference", "workshop", "meetup", "seminar", "general").default("general"),
        }),
    },
};