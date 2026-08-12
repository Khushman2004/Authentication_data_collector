"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const questionnaire_1 = require("../controllers/questionnaire");
const router = (0, express_1.Router)();
router.post('/', questionnaire_1.submitQuestionnaire);
exports.default = router;
