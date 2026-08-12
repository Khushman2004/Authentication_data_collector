"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const experiment_1 = require("../controllers/experiment");
const router = (0, express_1.Router)();
router.post('/start', experiment_1.startExperiment);
router.post('/:id/complete', experiment_1.completeExperiment);
exports.default = router;
