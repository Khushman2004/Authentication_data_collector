"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const participant_1 = require("../controllers/participant");
const router = (0, express_1.Router)();
router.post('/', participant_1.registerParticipant);
router.get('/:id', participant_1.getParticipant);
exports.default = router;
