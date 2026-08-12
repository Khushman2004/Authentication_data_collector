import { Request, Response } from 'express';
import prisma from '../database/client';

export const registerParticipant = async (req: Request, res: Response) => {
  try {
    const { consent, ageRange, experienceLevel } = req.body;

    if (!consent) {
      return res.status(400).json({ error: 'Consent is required' });
    }

    // Generate anonymous ID e.g., P-042
    const count = await prisma.participant.count();
    const anonymousCode = `P-${(count + 1).toString().padStart(3, '0')}`;

    // Randomize experiment order
    const experimentOrder = Math.random() > 0.5 ? 'PASSWORD_FIRST' : 'BIOMETRIC_FIRST';

    const participant = await prisma.participant.create({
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
  } catch (error) {
    console.error('Registration Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getParticipant = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const participant = await prisma.participant.findUnique({
      where: { id }
    });

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    res.json(participant);
  } catch (error) {
    console.error('Get Participant Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
