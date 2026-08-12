"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyAuthResponse = exports.generateAuthOptions = exports.verifyRegResponse = exports.generateRegOptions = void 0;
const server_1 = require("@simplewebauthn/server");
const client_1 = __importDefault(require("../database/client"));
const rpName = process.env.RP_NAME || 'Authentication Research Lab';
const rpID = process.env.RP_ID || 'localhost';
const origin = process.env.ORIGIN || 'http://localhost:5173';
// In-memory store for challenges
const userChallenges = {};
const generateRegOptions = async (req, res) => {
    try {
        const { participantId } = req.body;
        const participant = await client_1.default.participant.findUnique({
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
        };
        const options = await (0, server_1.generateRegistrationOptions)(optionsOpts);
        // Store challenge
        userChallenges[participantId] = options.challenge;
        res.json(options);
    }
    catch (error) {
        console.error('Registration Options Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.generateRegOptions = generateRegOptions;
const verifyRegResponse = async (req, res) => {
    try {
        const { participantId, response } = req.body;
        const expectedChallenge = userChallenges[participantId];
        if (!expectedChallenge) {
            return res.status(400).json({ error: 'No active challenge found' });
        }
        const verificationOpts = {
            response,
            expectedChallenge,
            expectedOrigin: origin,
            expectedRPID: rpID,
        };
        const verification = await (0, server_1.verifyRegistrationResponse)(verificationOpts);
        const { verified, registrationInfo } = verification;
        if (verified && registrationInfo) {
            const { id, publicKey } = registrationInfo.credential;
            const counter = registrationInfo.credential.counter || 0;
            const deviceType = registrationInfo.credentialDeviceType || 'singleDevice';
            // Save credential to DB
            await client_1.default.webAuthnCredential.create({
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
    }
    catch (error) {
        console.error('Verify Registration Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.verifyRegResponse = verifyRegResponse;
const generateAuthOptions = async (req, res) => {
    try {
        const { participantId } = req.body;
        const credentials = await client_1.default.webAuthnCredential.findMany({
            where: { participantId }
        });
        const optionsOpts = {
            rpID,
            allowCredentials: credentials.map(cred => ({
                id: cred.credentialId,
                type: 'public-key',
            })),
            userVerification: 'preferred',
        };
        const options = await (0, server_1.generateAuthenticationOptions)(optionsOpts);
        userChallenges[participantId] = options.challenge;
        res.json(options);
    }
    catch (error) {
        console.error('Auth Options Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.generateAuthOptions = generateAuthOptions;
const verifyAuthResponse = async (req, res) => {
    try {
        const { participantId, response } = req.body;
        const expectedChallenge = userChallenges[participantId];
        if (!expectedChallenge) {
            return res.status(400).json({ error: 'No active challenge found' });
        }
        const credentialIdStr = response.id;
        const credential = await client_1.default.webAuthnCredential.findUnique({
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
        };
        const verification = await (0, server_1.verifyAuthenticationResponse)(verificationOpts);
        const { verified, authenticationInfo } = verification;
        if (verified && authenticationInfo) {
            await client_1.default.webAuthnCredential.update({
                where: { id: credential.id },
                data: {
                    counter: BigInt(authenticationInfo.newCounter),
                    lastUsedAt: new Date()
                }
            });
        }
        delete userChallenges[participantId];
        res.json({ verified });
    }
    catch (error) {
        console.error('Verify Auth Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.verifyAuthResponse = verifyAuthResponse;
