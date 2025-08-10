const App = {
  $: {
    menu: document.querySelector('[data-id="menu"]'),
    menuItems: document.querySelector('[data-id="menu-items"]'),
    resetBtn: document.querySelector('[data-id="reset-btn"]'),
    newRoundBtn: document.querySelector('[data-id="new-round-btn"]'),
    squares: document.querySelectorAll('[data-id="square"]'),
    modal: document.querySelector('[data-id="modal"]'),
    modalText: document.querySelector('[data-id="modal-text"]'),
    modalBtn: document.querySelector('[data-id="modal-btn"]'),
    turn: document.querySelector('[data-id="turn"]'),
  },

  state: {
    moves: [],
  },

  getGameStatus(moves) {
    const p1Moves = moves
      .filter((move) => move.playerId === 1)
      .map((move) => +move.squareId)
    const p2Moves = moves
      .filter((move) => move.playerId === 2)
      .map((move) => +move.squareId)

    const winningPatterns = [
      [1, 2, 3],
      [1, 5, 9],
      [1, 4, 7],
      [2, 5, 8],
      [3, 5, 7],
      [3, 6, 9],
      [4, 5, 6],
      [7, 8, 9],
    ]
    let winner = null

    winningPatterns.forEach((patten) => {
      const p1wins = patten.every((value) => p1Moves.includes(value))
      const p2wins = patten.every((value) => p2Moves.includes(value))
      if (p1wins) winner = 1
      if (p2wins) winner = 2
    })

    return {
      status:
        moves.length === 9 || winner !== null ? 'complete' : 'in-progress',
      winner,
    }
  },

  init() {
    App.registerEventListeners()
  },

  //Register Event Listeners.........
  registerEventListeners() {
    App.$.menu.addEventListener('click', (event) => {
      App.$.menuItems.classList.toggle('hidden')
    })

    App.$.resetBtn.addEventListener('click', () => {
      console.log('Reset the game.')
    })
    App.$.newRoundBtn.addEventListener('click', () => {
      console.log('Clear the old round.')
    })

    App.$.modalBtn.addEventListener('click', () => {
      App.$.modal.classList.add('hidden')
      App.state.moves = []
      App.$.squares.forEach((square) => square.replaceChildren())
    })

    App.$.squares.forEach((square) => {
      square.addEventListener('click', (event) => {
        const hasMove = (squareId) => {
          const existingMove = App.state.moves.find(
            (move) => move.squareId === squareId
          )
          return existingMove !== undefined
        }

        if (hasMove(+square.id)) {
          return
        }

        // checking  the current player, so we can make move..
        const lastMove = App.state.moves.at(-1)
        const getOppositePlayer = (playerId) => (playerId == 1 ? 2 : 1)
        const currentPlayer =
          App.state.moves.length === 0
            ? 1
            : getOppositePlayer(lastMove.playerId)
        const nextPlayer = getOppositePlayer(currentPlayer)

        const squareIcon = document.createElement('i')
        const turnIcon = document.createElement('i')
        const turnLabel = document.createElement('p')
        turnLabel.innerText = `Player ${nextPlayer}, you are up!`

        if (currentPlayer === 1) {
          squareIcon.classList.add('fa-solid', 'fa-o', 'yellow')
          turnIcon.classList.add('fa-solid', 'fa-x', 'turquoise')
          turnLabel.classList = "turquoise"
        } else {
          squareIcon.classList.add('fa-solid', 'fa-x', 'turquoise')
          turnIcon.classList.add('fa-solid', 'fa-o', 'yellow')
          turnLabel.classList = "yellow"
        }

        App.$.turn.replaceChildren(turnIcon, turnLabel)

        App.state.moves.push({
          squareId: +square.id,
          playerId: currentPlayer,
        })
        square.replaceChildren(squareIcon)

        // check if is winner or tie game..
        const game = App.getGameStatus(App.state.moves)
        if (game.status === 'complete') {
          App.$.modal.classList.remove('hidden')
          let massage = ''
          if (game.winner) {
            massage = `Player ${game.winner} wins the game.`
          } else {
            massage = 'Game has tied.'
          }
          App.$.modalText.textContent = massage
        }
      })
    })
  },
}

window.addEventListener('load', App.init())
