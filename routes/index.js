

const express = require("express");
const router = express.Router();
const playerController = require("../controllers/playerController");

router.get("/players", playerController.getAllPlayers);
router.get("/players/:id", playerController.getPlayerById);
router.get("/players/team/:team", playerController.getPlayerByTeam);

router.post("/players", playerController.createPlayer);
router.put("/players", playerController.updatePlayer);
router.delete("/players", playerController.deletePlayer);

module.exports = router;