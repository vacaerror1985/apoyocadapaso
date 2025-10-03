const cardsData = [
    {
        name: "marihuana",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Cannabis_leaf_icon.svg/1024px-Cannabis_leaf_icon.svg.png"
    },
    {
        name: "alcohol",
        img: "https://cdn-icons-png.flaticon.com/512/565/565547.png"
    },
    {
        name: "cigarro",
        img: "https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
    },
    {
        name: "bullying1",
        img: "https://cdn-icons-png.flaticon.com/512/4140/4140592.png"
    },
    {
        name: "bullying2",
        img: "https://cdn-icons-png.flaticon.com/512/4140/4140603.png"
    },
    {
        name: "violencia",
        img: "https://cdn-icons-png.flaticon.com/512/4327/4327314.png"
    },
    {
        name: "drogas",
        img: "https://cdn-icons-png.flaticon.com/512/10406/10406879.png"
    },
    {
        name: "depresion",
        img: "https://cdn-icons-png.flaticon.com/512/921/921347.png"
    },
    {
        name: "ansiedad",
        img: "https://cdn-icons-png.flaticon.com/512/4088/4088982.png"
    },
    {
        name: "ayuda",
        img: "https://cdn-icons-png.flaticon.com/512/4334/4334865.png"
    }
];

// Repetimos cada tarjeta 2 veces para formar pares
let gameCards = [];
cardsData.forEach(card => {
    gameCards.push({...card});
    gameCards.push({...card});
});


// Función para mezclar las cartas
function shuffle(array) {
    for(let i = array.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

gameCards = shuffle(gameCards);

const gameBoard = document.getElementById("gameBoard");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

function createCard(cardData, index) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.name = cardData.name;
    card.dataset.index = index;

    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back"><img src="${cardData.img}" alt="${cardData.name}" /></div>
        </div>
    `;

    card.addEventListener("click", flipCard);
    return card;
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;

    checkForMatch();
}

function checkForMatch() {
    const isMatch = firstCard.dataset.name === secondCard.dataset.name;

    if (isMatch) {
        matchedPairs++;
        resetTurn();
        if (matchedPairs === cardsData.length) {
            setTimeout(() => {
                alert("¡Felicidades! Has completado el juego.");
                resetGame();
            }, 500);
        }
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function resetGame() {
    matchedPairs = 0;
    gameBoard.innerHTML = "";
    gameCards = shuffle(gameCards);
    gameCards.forEach((card, idx) => {
        gameBoard.appendChild(createCard(card, idx));
    });
}

// Inicializar el juego
resetGame();
