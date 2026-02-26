var LogicManager = /** @class */ (function () {
    function LogicManager(cardsValue, boardRows, boardColumns) {
        this.foundedPairs = 0;
        this.boardRows = boardRows;
        this.boardColumns = boardColumns;
        this.initializeCards(cardsValue);
        this.cardsValue = cardsValue;
    }
    LogicManager.prototype.reset = function () {
        this.initializeCards(this.cardsValue);
        this.foundedPairs = 0;
    };
    LogicManager.prototype.initializeCards = function (cardValue) {
        var cards = cardValue.reduce(function (cards, value) {
            cards.push(value);
            cards.push(value);
            return cards;
        }, []);
        this.shuffleArray(cards);
        this.cardsContent = this.reshape(cards, this.boardRows, this.boardColumns);
    };
    LogicManager.prototype.reshape = function (cards, row, col) {
        var cardMap = [];
        for (var i = 0; i < row; i++) {
            var rowCard = [];
            for (var j = 0; j < col; j++) {
                rowCard.push(cards[i * this.boardColumns + j]);
            }
            cardMap.push(rowCard);
        }
        return cardMap;
    };
    LogicManager.prototype.shuffleArray = function (array) {
        var _a;
        var shuffled = array;
        for (var i = shuffled.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            _a = [shuffled[j], shuffled[i]], shuffled[i] = _a[0], shuffled[j] = _a[1];
        }
        return shuffled;
    };
    LogicManager.prototype.getCardsContent = function () {
        return this.cardsContent;
    };
    LogicManager.prototype.checkIsPair = function (cards) {
        var card1 = cards[0], card2 = cards[1];
        if (this.cardsContent[card1.row][card1.col] ===
            this.cardsContent[card2.row][card2.col])
            this.foundedPairs += 1;
        return (this.cardsContent[card1.row][card1.col] ===
            this.cardsContent[card2.row][card2.col]);
    };
    LogicManager.prototype.getFoundedPairs = function () {
        return this.foundedPairs;
    };
    return LogicManager;
}());
var UIManager = /** @class */ (function () {
    function UIManager(rows, columns, cardsContent, logicManager) {
        this.flipedCardCount = 0;
        this.cards = [];
        this.rows = rows;
        this.columns = columns;
        this.buildGameUI(cardsContent);
        this.toggledCard = 0;
        this.flipedCards = [];
        this.logicManager = logicManager;
    }
    UIManager.prototype.buildTitle = function () {
        var _this = this;
        var conatiner = document.createElement("div");
        conatiner.classList.add("TitleConatiner");
        this.title = document.createElement("h1");
        this.title.innerHTML = "Find Pairs";
        this.title.classList.add("GameTitle");
        conatiner.appendChild(this.title);
        this.resetButton = document.createElement("button");
        this.resetButton.id = "resetButton";
        this.resetButton.textContent = "reset Game";
        this.resetButton.onclick = function () {
            _this.logicManager.reset();
            _this.reset();
        };
        conatiner.appendChild(this.resetButton);
        return conatiner;
    };
    UIManager.prototype.reset = function () {
        this.cards = [];
        this.buildGameUI(this.logicManager.getCardsContent());
        this.toggledCard = 0;
        this.flipedCards = [];
    };
    UIManager.prototype.flipCard = function (row, col) {
        if (this.flipedCardCount == 2 ||
            this.cards[row][col].classList.contains("flipedCard") ||
            this.cards[row][col].classList.contains("CardInCenter"))
            return;
        this.flipedCardCount += 1;
        this.flipedCards.push({ row: row, col: col });
        this.cards[row][col].classList.add("flipedCard");
    };
    UIManager.prototype.buildBoard = function (cardContnets) {
        var _this = this;
        this.board = document.createElement("div");
        this.board.classList.add("GameBoard");
        this.board.style.setProperty("grid-template-columns", "repeat(".concat(this.columns, ", auto)"));
        cardContnets.forEach(function (rowContent, row_index) {
            var rowCell = [];
            rowContent.forEach(function (value, col_index) {
                var Card = _this.buildCard(row_index, col_index, value);
                rowCell.push(Card);
                _this.board.appendChild(Card);
            });
            _this.cards.push(rowCell);
        });
        return this.board;
    };
    UIManager.prototype.buildGameUI = function (cardContnets) {
        var game = document.createElement("div");
        game.classList.add("GameContainer");
        game.appendChild(this.buildTitle());
        game.appendChild(this.buildBoard(cardContnets));
        document.body.innerHTML = "";
        document.body.appendChild(game);
        // setTimeout(() => {
        //   this.dealCards();
        // }, 1000);
    };
    UIManager.prototype.buildCard = function (row_index, col_index, value) {
        var _this = this;
        var cardContainer = document.createElement("div");
        var card = document.createElement("div");
        var frontSide = document.createElement("div");
        var backSide = document.createElement("div");
        frontSide.classList.add("FrontSide");
        backSide.classList.add("BackSide");
        cardContainer.classList.add("cardContainer");
        frontSide.innerHTML = "".concat(this.rows * row_index + col_index + 1);
        backSide.style.backgroundImage = "url(\"CardContents/dragon_".concat(parseInt(value) + 1, ".jpg\")");
        card.classList.add("card");
        card.appendChild(frontSide);
        card.appendChild(backSide);
        cardContainer.appendChild(card);
        cardContainer.onclick = function () {
            _this.flipCard(row_index, col_index);
            if (_this.flipedCardCount == 2) {
                setTimeout(function () {
                    if (!_this.logicManager.checkIsPair(_this.flipedCards)) {
                        _this.flipCardBack(_this.flipedCards[0]);
                        _this.flipCardBack(_this.flipedCards[1]);
                    }
                    _this.flipedCardCount = 0;
                    _this.flipedCards = [];
                    if (_this.logicManager.getFoundedPairs() ==
                        (_this.rows * _this.columns) / 2)
                        _this.title.textContent = "you won!";
                }, 1000);
            }
        };
        return cardContainer;
    };
    UIManager.prototype.flipCardBack = function (card) {
        this.cards[card.row][card.col].classList.remove("flipedCard");
    };
    return UIManager;
}());
var logicManager = new LogicManager(["0", "1", "2", "3", "4", "5", "6", "7"], 4, 4);
var uIManger = new UIManager(4, 4, logicManager.getCardsContent(), logicManager);
