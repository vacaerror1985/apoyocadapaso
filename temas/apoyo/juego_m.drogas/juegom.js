const cardsData = [
    {
        name: "marihuana",
        img: "imagenes/drogas1.png"
    },
    {
        name: "alcohol",
        img: "imagenes/drogas2.png"
    },
    {
        name: "cigarro",
        img: "imagenes/drogas3.png"
    },
    {
        name: "bullying1",
        img: "imagenes/drogas4.png"
    },
    {
        name: "bullying2",
        img: "imagenes/drogas5.png"
    },
    {
        name: "violencia",
        img: "imagenes/bullying1.jpg"
    },
    {
        name: "drogas",
        img: "imagenes/bullying2.png"
    },
    {
        name: "depresion",
        img: "imagenes/bullying3.webp"
    },
    {
        name: "ansiedad",
        img: "imagenes/bullying4.png"
    },
    {
        name: "ayuda",
        img: "imagenes/bullying5.png"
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
