const express = require('express');
const router = express.Router();
const teamController = require('../controllers/team.controller');

// GET /api/teams
router.get('/', teamController.getAllTeams);
// GET /api/teams/:id
router.get('/:id', teamController.getTeamById);
// POST /api/teams
router.post('/', teamController.createTeam);
// PUT /api/teams/:id
router.put('/:id', teamController.updateTeam);
// DELETE /api/teams/:id
router.delete('/:id', teamController.deleteTeam);

module.exports = router;
