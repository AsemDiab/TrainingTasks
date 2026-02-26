type GameStatus = "playing" | "won";
type card_coordinates = { row: number; col: number };

class LogicManager {
  private cardsContent: string[][];
  private boardRows: number;
  private boardColumns: number;
  private foundedPairs: number = 0;
  private cardsValue: string[];
  constructor(cardsValue: string[], boardRows: number, boardColumns: number) {
    this.boardRows = boardRows;
    this.boardColumns = boardColumns;
    this.initializeCards(cardsValue);
    this.cardsValue = cardsValue;
  }

  reset() {
    this.initializeCards(this.cardsValue);
    this.foundedPairs = 0;
  }

  initializeCards(cardValue: string[]) {
    const cards: string[] = (cardValue as string[]).reduce(
      (cards: string[], value: string) => {
        cards.push(value);
        cards.push(value);
        return cards;
      },
      [] as string[],
    );

    this.shuffleArray(cards);

    this.cardsContent = this.reshape(cards, this.boardRows, this.boardColumns);
  }

  reshape(cards: string[], row: number, col: number) {
    const cardMap: string[][] = [];
    for (let i = 0; i < row; i++) {
      const rowCard = [];
      for (let j = 0; j < col; j++) {
        rowCard.push(cards[i * this.boardColumns + j]);
      }
      cardMap.push(rowCard);
    }
    return cardMap;
  }

  shuffleArray(array: string[]): string[] {
    const shuffled = array;

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  getCardsContent(): string[][] {
    return this.cardsContent;
  }

  checkIsPair(cards: { row: number; col: number }[]): boolean {
    const [card1, card2] = cards;
    if (
      this.cardsContent[card1.row][card1.col] ===
      this.cardsContent[card2.row][card2.col]
    )
      this.foundedPairs += 1;
    return (
      this.cardsContent[card1.row][card1.col] ===
      this.cardsContent[card2.row][card2.col]
    );
  }

  getFoundedPairs(): number {
    return this.foundedPairs;
  }
}

class UIManager {
  cards: HTMLDivElement[][];
  title: HTMLHeadingElement;
  toggledCard: number;
  board: HTMLDivElement;
  rows: number;
  columns: number;
  flipedCardCount: number = 0;
  flipedCards: { row: number; col: number }[];
  logicManager: LogicManager;
  resetButton: HTMLButtonElement;

  constructor(
    rows: number,
    columns: number,
    cardsContent: string[][],
    logicManager: LogicManager,
  ) {
    this.cards = [];
    this.rows = rows;
    this.columns = columns;
    this.buildGameUI(cardsContent);
    this.toggledCard = 0;
    this.flipedCards = [];
    this.logicManager = logicManager;
  }
  buildTitle(): HTMLDivElement {
    const conatiner = document.createElement("div");
    conatiner.classList.add("TitleConatiner");
    this.title = document.createElement("h1");
    this.title.innerHTML = "Find Pairs";
    this.title.classList.add("GameTitle");
    conatiner.appendChild(this.title);
    this.resetButton = document.createElement("button");
    this.resetButton.id = "resetButton";
    this.resetButton.textContent = "reset Game";
    this.resetButton.onclick = () => {
      this.logicManager.reset();
      this.reset();
    };

    conatiner.appendChild(this.resetButton);

    return conatiner;
  }

  reset() {
    this.cards = [];
    this.buildGameUI(this.logicManager.getCardsContent());
    this.toggledCard = 0;
    this.flipedCards = [];
  }
  flipCard(row: number, col: number) {
    if (
      this.flipedCardCount == 2 ||
      this.cards[row][col].classList.contains("flipedCard") ||
      this.cards[row][col].classList.contains("CardInCenter")
    )
      return;

    this.flipedCardCount += 1;
    this.flipedCards.push({ row, col });
    this.cards[row][col].classList.add("flipedCard");
  }
  buildBoard(cardContnets: string[][]): HTMLDivElement {
    this.board = document.createElement("div");
    this.board.classList.add("GameBoard");
    this.board.style.setProperty(
      "grid-template-columns",
      `repeat(${this.columns}, auto)`,
    );

    cardContnets.forEach((rowContent, row_index) => {
      const rowCell: HTMLDivElement[] = [];
      rowContent.forEach((value, col_index) => {
        const Card = this.buildCard(row_index, col_index, value);
        rowCell.push(Card);
        this.board.appendChild(Card);
      });
      this.cards.push(rowCell);
    });

    return this.board;
  }

  buildGameUI(cardContnets: string[][]) {
    const game = document.createElement("div");
    game.classList.add("GameContainer");
    game.appendChild(this.buildTitle());
    game.appendChild(this.buildBoard(cardContnets));
    document.body.innerHTML = "";
    document.body.appendChild(game);

    // setTimeout(() => {
    //   this.dealCards();
    // }, 1000);
  }

  buildCard(
    row_index: number,
    col_index: number,
    value: string,
  ): HTMLDivElement {
    const cardContainer = document.createElement("div");
    const card = document.createElement("div");
    const frontSide = document.createElement("div");
    const backSide = document.createElement("div");

    frontSide.classList.add("FrontSide");
    backSide.classList.add("BackSide");
    cardContainer.classList.add("cardContainer");

    frontSide.innerHTML = `${this.rows * row_index + col_index + 1}`;
    backSide.style.backgroundImage = `url("CardContents/dragon_${parseInt(value) + 1}.jpg")`;
    card.classList.add("card");
    card.appendChild(frontSide);
    card.appendChild(backSide);
    cardContainer.appendChild(card);
    cardContainer.onclick = () => {
      this.flipCard(row_index, col_index);
      if (this.flipedCardCount == 2) {
        setTimeout(() => {
          if (!this.logicManager.checkIsPair(this.flipedCards)) {
            this.flipCardBack(this.flipedCards[0]);
            this.flipCardBack(this.flipedCards[1]);
          }
          this.flipedCardCount = 0;
          this.flipedCards = [];
          if (
            this.logicManager.getFoundedPairs() ==
            (this.rows * this.columns) / 2
          )
            this.title.textContent = "you won!";
        }, 1000);
      }
    };

    return cardContainer;
  }

  flipCardBack(card: card_coordinates) {
    this.cards[card.row][card.col].classList.remove("flipedCard");
  }
}

const logicManager = new LogicManager(
  ["0", "1", "2", "3", "4", "5", "6", "7"],
  4,
  4,
);

const uIManger = new UIManager(
  4,
  4,
  logicManager.getCardsContent(),
  logicManager,
);
