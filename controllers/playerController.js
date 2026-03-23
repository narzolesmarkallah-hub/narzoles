//SQL
const connection = require("../config/db");

// get all players
exports.getAllPlayers = (req, res) => {
  connection.query("SELECT * FROM players", (err, rows, fields) => {
    if (err) throw err;
    res.json(rows);
  });
};

//   player by ID
exports.getPlayerById = (req, res) => {
  const id = req.params.id;

  connection.query(
    "SELECT * FROM players WHERE id=?",
    [id],
    (err, rows, fields) => {
      if (err) throw err;
      res.json(rows);
    }
  );
};

// Get player by team
exports.getPlayerByTeam = (req, res) => {
  const team = req.params.team;

  connection.query(
    "SELECT * FROM players WHERE team=?",
    [team],
    (err, rows, fields) => {
      if (err) throw err;
      res.json(rows);
    }
  );
};

//  CREATE
exports.createPlayer = (req, res) => {
  const { player_name, team, position, jersey_number, points_per_game } = req.body;

  connection.query(
    "INSERT INTO players (player_name, team, position, jersey_number, points_per_game) VALUES (?, ?, ?, ?, ?)",
    [player_name, team, position, jersey_number, points_per_game],
    (err, result) => {
      if (err) throw err;

      res.json({
        message: "Player created successfully",
        playerId: result.insertId,
      });
    }
  );
};

//  UPDATE player
exports.updatePlayer = (req, res) => {
  const { id, player_name, team, position, jersey_number, points_per_game } = req.body;

  connection.query(
    "UPDATE players SET player_name=?, team=?, position=?, jersey_number=?, points_per_game=? WHERE id=?",
    [player_name, team, position, jersey_number, points_per_game, id],
    (err, result) => {
      if (err) throw err;

      if (result.affectedRows > 0) {
        res.json({ message: "Player updated successfully" });
      } else {
        res.status(404).json({ message: "Player not found" });
      }
    }
  );
};


exports.deletePlayer = (req, res) => {
  const id = req.body.id;

  connection.query(
    "DELETE FROM players WHERE id=?",
    [id],
    (err, result) => {
      if (err) throw err;

      if (result.affectedRows > 0) {
        res.json({ message: "Player deleted successfully" });
      } else {
        res.status(404).json({ message: "Player not found" });
      }
    }
  );
};