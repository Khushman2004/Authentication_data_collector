"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitQuestionnaire = void 0;
const client_1 = __importDefault(require("../database/client"));
const submitQuestionnaire = async (req, res) => {
    try {
        const { participantId, passwordEase, biometricEase, passwordSpeed, biometricSpeed, passwordConvenience, biometricConvenience, passwordSecurity, biometricSecurity, passwordSatisfaction, biometricSatisfaction, passwordWillingness, biometricWillingness, preferredMethod } = req.body;
        const existing = await client_1.default.questionnaireResponse.findUnique({
            where: { participantId }
        });
        if (existing) {
            return res.status(400).json({ error: 'Questionnaire already submitted' });
        }
        const response = await client_1.default.questionnaireResponse.create({
            data: {
                participantId,
                passwordEase, biometricEase,
                passwordSpeed, biometricSpeed,
                passwordConvenience, biometricConvenience,
                passwordSecurity, biometricSecurity,
                passwordSatisfaction, biometricSatisfaction,
                passwordWillingness, biometricWillingness,
                preferredMethod
            }
        });
        res.status(201).json(response);
    }
    catch (error) {
        console.error('Submit Questionnaire Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.submitQuestionnaire = submitQuestionnaire;
