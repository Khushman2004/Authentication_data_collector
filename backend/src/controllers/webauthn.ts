import { Request, Response } from 'express';
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse
} from '@simplewebauthn/server';
import type { GenerateRegistrationOptionsOpts, VerifyRegistrationResponseOpts, GenerateAuthenticationOptionsOpts, VerifyAuthenticationResponseOpts } from '@simplewebauthn/server';
import prisma from '../database/client';

const rpName = process.env.RP_NAME || 'Authentication Research Lab';
const rpID = process.env.RP_ID || 'localhost';
const origin = process.env.ORIGIN || 'http://localhost:5173';

// In-memory store for challenges
const userChallenges: { [participantId: string]: string } = {};

export const generateRegOptions = async (req: Request, res: Response) => {
  try {
    const { participantId } = req.body;
    
    const participant = await prisma.participant.findUnique({
      where: { id: participantId }
    });

    if (!participant) {
      return res.status(404).json({ error: 'Participant not found' });
    }

    const optionsOpts = {
      rpName,
      rpID,
      userID: new Uint8Array(Buffer.from(participant.id)),
      userName: participant.anonymousCode,
      userDisplayName: participant.anonymousCode,
      attestationType: 'none',
      authenticatorSelection: {
        residentKey: 'required',
        userVerification: 'preferred',
      }
    } as any;

    const options = await generateRegistrationOptions(optionsOpts);
    
    // Store challenge
    userChallenges[participantId] = options.challenge;

    res.json(options);
  } catch (error) {
    console.error('Registration Options Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyRegResponse = async (req: Request, res: Response) => {
  try {
    const { participantId, response } = req.body;
    const expectedChallenge = userChallenges[participantId];

    if (!expectedChallenge) {
      return res.status(400).json({ error: 'No active challenge found' });
    }

    const verificationOpts: VerifyRegistrationResponseOpts = {
      response,
      expectedChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
    };

    const verification = await verifyRegistrationResponse(verificationOpts);
    const { verified, registrationInfo } = verification as any;

    if (verified && registrationInfo) {
      const { id, publicKey } = registrationInfo.credential;
      const counter = registrationInfo.credential.counter || 0;
      const deviceType = registrationInfo.credentialDeviceType || 'singleDevice';
      
      // Save credential to DB
      await prisma.webAuthnCredential.create({
        data: {
          participantId,
          credentialId: id,
          publicKey: Buffer.from(publicKey),
          counter: BigInt(counter),
          authenticatorType: deviceType,
        }
      });
    }

    delete userChallenges[participantId];
    res.json({ verified });
  } catch (error) {
    console.error('Verify Registration Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const generateAuthOptions = async (req: Request, res: Response) => {
  try {
    const { participantId } = req.body;

    const credentials = await prisma.webAuthnCredential.findMany({
      where: { participantId }
    });

    const optionsOpts: GenerateAuthenticationOptionsOpts = {
      rpID,
      allowCredentials: credentials.map(cred => ({
        id: cred.credentialId,
        type: 'public-key',
      })) as any,
      userVerification: 'preferred',
    };

    const options = await generateAuthenticationOptions(optionsOpts);
    
    userChallenges[participantId] = options.challenge;

    res.json(options);
  } catch (error) {
    console.error('Auth Options Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyAuthResponse = async (req: Request, res: Response) => {
  try {
    const { participantId, response } = req.body;
    const expectedChallenge = userChallenges[participantId];

    if (!expectedChallenge) {
      return res.status(400).json({ error: 'No active challenge found' });
    }

    const credentialIdStr = response.id;
    const credential = await prisma.webAuthnCredential.findUnique({
      where: { credentialId: credentialIdStr }
    });

    if (!credential) {
      return res.status(400).json({ error: 'Credential not found' });
    }

    const verificationOpts = {
      response,
      expectedChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      credential: {
        id: credential.credentialId,
        publicKey: new Uint8Array(credential.publicKey),
        counter: Number(credential.counter),
      }
    } as any;

    const verification = await verifyAuthenticationResponse(verificationOpts);
    const { verified, authenticationInfo } = verification as any;

    if (verified && authenticationInfo) {
      await prisma.webAuthnCredential.update({
        where: { id: credential.id },
        data: {
          counter: BigInt(authenticationInfo.newCounter),
          lastUsedAt: new Date()
        }
      });
    }

    delete userChallenges[participantId];
    res.json({ verified });
  } catch (error) {
    console.error('Verify Auth Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
