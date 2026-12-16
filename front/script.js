
const API_URL = 'http://localhost:3000/player';

const playerForm = document.getElementById('playerForm');
const submitBtn = document.getElementById('submitBtn');


const params = new URLSearchParams(window.location.search);
const playerId = params.get('id');

// EDIT MOde will be on 
if (playerId) {
    submitBtn.textContent = 'Update Player';
    submitBtn.disabled = true;
    getPlayerDetails();
}

async function getPlayerDetails() {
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
        const fields = [
            'name', 'dob', 'photoURL', 'birthplace', 'career',
            'numberOfMatches', 'score', 'fifties', 'centuries', 'wickets', 'average'
        ];

        fields.forEach(field => {
            document.getElementById(field).value = player[field] ?? '';
        });
        submitBtn.disabled = false;
    } catch (error) {
        alert(error.message);
    }
}

// ADD OR UPDATE PLAYER
playerForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    try {
        // Collect all form data
        const playerData = {
            name: document.getElementById('name').value,
            dob: document.getElementById('dob').value,
            photoURL: document.getElementById('photoURL').value,
            birthplace: document.getElementById('birthplace').value,
            career: document.getElementById('career').value,
            numberOfMatches: Number(document.getElementById('numberOfMatches').value),
            score: Number(document.getElementById('score').value),
            fifties: Number(document.getElementById('fifties').value),
            centuries: Number(document.getElementById('centuries').value),
            wickets: Number(document.getElementById('wickets').value),
            average: Number(document.getElementById('average').value)
        };

        // Decide whether to ADD or UPDATE
        const url = playerId
            ? `${API_URL}/${playerId}`
            : `${API_URL}/add`;

        const method = playerId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(playerData)
        });

        if (!response.ok) {
            throw new Error('Failed to save player');
        }

        alert(playerId
            ? 'Player updated successfully!'
            : 'Player added successfully!');

        if (playerId) {
            window.location.href = `player.html?id=${playerId}`;
            return;
        }

        playerForm.reset();

    } catch (error) {
        alert(error.message);
    }
});




const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    searchPlayer(searchInput.value.trim());
});

// Also search when Enter is pressed
searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        searchPlayer(searchInput.value.trim());
    }
});

async function searchPlayer(name) {
    if (!name) {
        alert('Please enter player name');
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/player/search?name=${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            throw new Error('Failed to search player');
        }

        const data = await response.json();

        console.log(data.players);

        const player = data.players[0];

        if (player) {
            window.location.href = `player.html?id=${encodeURIComponent(player.id)}`;
        } else {
            alert('No player found');
        }



    } catch (error) {
        console.log(error.message);
    }
}