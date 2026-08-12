"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeExperiment = exports.startExperiment = void 0;
const client_1 = __importDefault(require("../database/client"));
const startExperiment = async (req, res) => {
    try {
        const { participantId, method, attemptNumber } = req.body;
        const experiment = await client_1.default.experiment.create({
            data: {
                participantId,
                method,
                attemptNumber,
                startedAt: new Date(),
                success: false,
                retryCount: 0,
            }
        });
        res.status(201).json(experiment);
    }
    catch (error) {
        console.error('Start Experiment Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.startExperiment = startExperiment;
const completeExperiment = async (req, res) => {
    try {
        const id = req.params.id;
        const { success, durationMs, failureReason, retryCount, passwordStrength, authenticatorType } = req.body;
        const experiment = await client_1.default.experiment.update({
            where: { id },
            data: {
                completedAt: new Date(),
                success,
                durationMs,
                failureReason,
                retryCount,
                passwordStrength,
                authenticatorType,
            }
        });
        res.json(experiment);
    }
    catch (error) {
        console.error('Complete Experiment Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.completeExperiment = completeExperiment;
