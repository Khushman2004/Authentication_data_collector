import { Request, Response } from 'express';
import prisma from '../database/client';

export const submitQuestionnaire = async (req: Request, res: Response) => {
  try {
    const {
      participantId,
      passwordEase, biometricEase,
      passwordSpeed, biometricSpeed,
      passwordConvenience, biometricConvenience,
      passwordSecurity, biometricSecurity,
      passwordSatisfaction, biometricSatisfaction,
      passwordWillingness, biometricWillingness,
      preferredMethod
    } = req.body;

    const existing = await prisma.questionnaireResponse.findUnique({
      where: { participantId }
    });

    if (existing) {
      return res.status(400).json({ error: 'Questionnaire already submitted' });
    }

    const response = await prisma.questionnaireResponse.create({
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
  } catch (error) {
    console.error('Submit Questionnaire Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
