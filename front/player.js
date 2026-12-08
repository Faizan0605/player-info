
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
            <h2>${escapeHTML(player.name)}</h2>

            <img
                src="${escapeHTML(player.photoURL || '')}"
                alt="${escapeHTML(player.name)}"
                width="200"
            >

            <p><strong>Date of Birth:</strong> ${escapeHTML(player.dob)}</p>
            <p><strong>Birthplace:</strong> ${escapeHTML(player.birthplace)}</p>
            <p><strong>Career:</strong> ${escapeHTML(player.career)}</p>
            <p><strong>Matches:</strong> ${escapeHTML(player.numberOfMatches)}</p>
            <p><strong>Total Score:</strong> ${escapeHTML(player.score)}</p>
            <p><strong>Fifties:</strong> ${escapeHTML(player.fifties)}</p>
            <p><strong>Centuries:</strong> ${escapeHTML(player.centuries)}</p>
            <p><strong>Wickets:</strong> ${escapeHTML(player.wickets)}</p>
            <p><strong>Average:</strong> ${escapeHTML(player.average)}</p>
        `;

    } catch (error) {
        playerDetails.textContent = error.message;
    }
}

// Escape server-provided text before inserting it into HTML
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

getPlayerDetails();
