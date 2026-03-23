const playerList = document.querySelector("#player-list");
const addBtn = document.querySelector("#add");
const updateBtn = document.querySelector("#update");
const deleteBtn = document.querySelector("#delete");

// Load players on page load
window.addEventListener("load", getPlayers);

// ADD player
addBtn.addEventListener("click", () => {
  const player_name = document.querySelector("#player_name").value.trim();
  const team = document.querySelector("#team").value.trim();
  const position = document.querySelector("#position").value.trim();
  const jersey_number = parseInt(document.querySelector("#jersey_number").value) || 0;
  const points_per_game = parseFloat(document.querySelector("#points_per_game").value) || 0;

  if (!player_name || !team) { alert("Player Name and Team are required"); return; }

  const formData = { player_name, team, position, jersey_number, points_per_game };

  fetch("http://localhost:7000/api/players", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  })
  .then(() => { alert("Player Added Successfully"); resetForm(); getPlayers(); })
  .catch(err => console.log(err));
});

// GET players
function getPlayers() {
  fetch("http://localhost:7000/api/players")
  .then(res => res.json())
  .then(data => {
    if (!data || data.length === 0) {
      playerList.innerHTML = "<div>No players found</div>";
      return;
    }

    let html = "<table><thead><tr><th>ID</th><th>Player Name</th><th>Team</th><th>Position</th><th>Jersey</th><th>PPG</th><th>Actions</th></tr></thead><tbody>";
    data.forEach(player => {
      html += `<tr>
        <td>${player.id}</td>
        <td>${player.player_name}</td>
        <td>${player.team}</td>
        <td>${player.position}</td>
        <td>${player.jersey_number}</td>
        <td>${player.points_per_game}</td>
        <td>
          <a onclick="editPlayer(${player.id})">Edit</a>
          <a onclick="deletePlayer(${player.id})">Delete</a>
        </td>
      </tr>`;
    });
    html += "</tbody></table>";
    playerList.innerHTML = html;
  })
  .catch(err => console.log(err));
}

// EDIT player
function editPlayer(id) {
  fetch(`http://localhost:7000/api/players/${id}`)
  .then(res => res.json())
  .then(data => {
    const player = Array.isArray(data) ? data[0] : data;
    document.querySelector("#player_name").value = player.player_name;
    document.querySelector("#team").value = player.team;
    document.querySelector("#position").value = player.position;
    document.querySelector("#jersey_number").value = player.jersey_number;
    document.querySelector("#points_per_game").value = player.points_per_game;
    document.querySelector("#ID").value = player.id;

    addBtn.style.display = "none";
    updateBtn.style.display = "inline-block";
  })
  .catch(err => console.log(err));
}

// DELETE player
function deletePlayer(id) {
  if (!confirm("Are you sure you want to delete this player?")) return;

  fetch("http://localhost:7000/api/players", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  })
  .then(() => { alert("Player Deleted"); resetForm(); getPlayers(); })
  .catch(err => console.log(err));
}

// UPDATE player
updateBtn.addEventListener("click", () => {
  const id = document.querySelector("#ID").value;
  const player_name = document.querySelector("#player_name").value.trim();
  const team = document.querySelector("#team").value.trim();
  const position = document.querySelector("#position").value.trim();
  const jersey_number = parseInt(document.querySelector("#jersey_number").value) || 0;
  const points_per_game = parseFloat(document.querySelector("#points_per_game").value) || 0;

  if (!player_name || !team) { alert("Player Name and Team are required"); return; }

  const formData = { id, player_name, team, position, jersey_number, points_per_game };

  fetch("http://localhost:7000/api/players", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  })
  .then(() => { alert("Player Updated"); resetForm(); getPlayers(); })
  .catch(err => console.log(err));
});

// Reset form
function resetForm() {
  document.querySelector("#player_name").value = "";
  document.querySelector("#team").value = "";
  document.querySelector("#position").value = "";
  document.querySelector("#jersey_number").value = "";
  document.querySelector("#points_per_game").value = "";
  document.querySelector("#ID").value = "";
  addBtn.style.display = "inline-block";
  updateBtn.style.display = "none";
}