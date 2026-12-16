
const API_URL = 'http://localhost:3000/player';

const params = new URLSearchParams(window.location.search);
const playerId = params.get('id');

const playerDetails = document.getElementById('playerDetails');
const editPlayerBtn = document.getElementById('editPlayerBtn');

if (playerId) {
    editPlayerBtn.addEventListener('click', () => {
        window.location.href = `index.html?id=${encodeURIComponent(playerId)}`;
    });
} else {
    editPlayerBtn.hidden = true;
}

async function getPlayerDetails() {
    if (!playerId) {
        playerDetails.textContent = 'Player ID not provided';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${playerId}`);

        if (!response.ok) {
            throw new Error('Player not found');
        }

        const payload = await response.json();

        if (!payload.success || !payload.player) {
            throw new Error(payload.message || payload.error || 'Player not found');
        }

        const player = payload.player;

        playerDetails.innerHTML = `
        <h2>${player.name}</h2>

        <img
            src="${player.photoURL || ''}"
            alt="${player.name}"
            width="200"
        >

        <p><strong>Date of Birth:</strong> ${player.dob}</p>
        <p><strong>Birthplace:</strong> ${player.birthplace}</p>
        <p><strong>Career:</strong> ${player.career}</p>
        <p><strong>Matches:</strong> ${player.numberOfMatches}</p>
        <p><strong>Total Score:</strong> ${player.score}</p>
        <p><strong>Fifties:</strong> ${player.fifties}</p>
        <p><strong>Centuries:</strong> ${player.centuries}</p>
        <p><strong>Wickets:</strong> ${player.wickets}</p>
        <p><strong>Average:</strong> ${player.average}</p>
`;

    } catch (error) {
        playerDetails.textContent = error.message;
    }
}


getPlayerDetails();
