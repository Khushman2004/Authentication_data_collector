import { Request, Response } from 'express';
import prisma from '../database/client';

export const startExperiment = async (req: Request, res: Response) => {
  try {
    const { participantId, method, attemptNumber } = req.body;

    const experiment = await prisma.experiment.create({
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
  } catch (error) {
    console.error('Start Experiment Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const completeExperiment = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { success, durationMs, failureReason, retryCount, passwordStrength, authenticatorType } = req.body;

    const experiment = await prisma.experiment.update({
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
  } catch (error) {
    console.error('Complete Experiment Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
