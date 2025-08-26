let games = [];

fetch('assets/games.json')
  .then(res => res.json())
  .then(data => {
    games = data;
    populateCategories();
    displayGames(games);
  });

function displayGames(games) {
  const results = document.getElementById('results');
  results.innerHTML = '';
  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <h3>${game.Name}</h3>
      <img src="${game.Image}" alt="${game.Name}" />
      <p><strong>Year:</strong> ${game['Year Published']}</p>
      <p><strong>Categories:</strong> ${game.Categories}</p>
      <p><strong>Mechanics:</strong> ${game.Mechanics}</p>
    `;
    results.appendChild(card);
  });
}

document.getElementById('searchInput').addEventListener('input', function() {
  const query = this.value.toLowerCase();
  const filtered = games.filter(game => game.Name.toLowerCase().includes(query));
  displayGames(filtered);
});

document.getElementById('categoryFilter').addEventListener('change', function() {
  const category = this.value;
  const filtered = category ? games.filter(game => game.Categories && game.Categories.includes(category)) : games;
  displayGames(filtered);
});

function populateCategories() {
  const categories = new Set();
  games.forEach(game => {
    if (game.Categories) {
      game.Categories.split(',').forEach(cat => categories.add(cat.trim()));
    }
  });
  const select = document.getElementById('categoryFilter');
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

function rollDie() {
  alert("You rolled a " + (Math.floor(Math.random() * 6) + 1));
}

function startTimer() {
  let time = 60;
  const display = document.getElementById('timerDisplay');
  display.textContent = "Time left: 60s";
  const interval = setInterval(() => {
    time--;
    display.textContent = "Time left: " + time + "s";
    if (time <= 0) {
      clearInterval(interval);
      display.textContent = "Time's up!";
    }
  }, 1000);
}

function generateLuckyGame() {
  const randomGame = games[Math.floor(Math.random() * games.length)];
  alert("Your lucky game is: " + randomGame.Name);
}

function lookupScrabble() {
  const word = document.getElementById('scrabbleInput').value.trim();
  if (!word) return alert("Enter a word to look up.");
  const valid = /^[a-zA-Z]+$/.test(word);
  alert(valid ? `"${word}" is a valid Scrabble word.` : `"${word}" is not a valid Scrabble word.`);
}

function selectFirstPlayer() {
  const color = document.getElementById('colorSelector').value;
  alert("First player is: " + color);
}
