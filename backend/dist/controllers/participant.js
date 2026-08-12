"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getParticipant = exports.registerParticipant = void 0;
const client_1 = __importDefault(require("../database/client"));
const registerParticipant = async (req, res) => {
    try {
        const { consent, ageRange, experienceLevel } = req.body;
        if (!consent) {
            return res.status(400).json({ error: 'Consent is required' });
        }
        // Generate anonymous ID e.g., P-042
        const count = await client_1.default.participant.count();
        const anonymousCode = `P-${(count + 1).toString().padStart(3, '0')}`;
        // Randomize experiment order
        const experimentOrder = Math.random() > 0.5 ? 'PASSWORD_FIRST' : 'BIOMETRIC_FIRST';
        const participant = await client_1.default.participant.create({
            data: {
                anonymousCode,
                consent,
                consentTimestamp: new Date(),
                ageRange,
                experienceLevel,
                experimentOrder,
            }
        });
        res.status(201).json({
            id: participant.id,
            anonymousCode: participant.anonymousCode,
            experimentOrder: participant.experimentOrder
        });
    }
    catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.registerParticipant = registerParticipant;
const getParticipant = async (req, res) => {
    try {
        const id = req.params.id;
        const participant = await client_1.default.participant.findUnique({
            where: { id }
        });
        if (!participant) {
            return res.status(404).json({ error: 'Participant not found' });
        }
        res.json(participant);
    }
    catch (error) {
        console.error('Get Participant Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getParticipant = getParticipant;
