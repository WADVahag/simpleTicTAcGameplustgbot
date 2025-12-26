let board = ['', '', '', '', '', '', '', '', ''];
let playerScore = 0;
let computerScore = 0;
let currentPlayer = 'X';
let gameOver = false;
let botToken = 'YOUR_BOT_TOKEN_HERE'; // Will be replaced with actual token
let chatId = 'YOUR_CHAT_ID_HERE'; // Will be replaced with actual chat ID

// Initialize game
document.querySelectorAll('.cell').forEach((cell, index) => {
    cell.addEventListener('click', () => handlePlayerMove(index));
});

document.getElementById('resetBtn').addEventListener('click', resetGame);

function handlePlayerMove(index) {
    if (board[index] === '' && !gameOver && currentPlayer === 'X') {
        board[index] = 'X';
        document.querySelectorAll('.cell')[index].textContent = 'X';
        
        if (checkWin('X')) {
            endGame('win');
            return;
        }
        
        if (isBoardFull()) {
            endGame('draw');
            return;
        }
        
        currentPlayer = 'O';
        document.getElementById('gameStatus').textContent = "Computer's Turn";
        
        setTimeout(() => {
            computerMove();
        }, 500);
    }
}

function computerMove() {
    let bestScore = -Infinity;
    let bestMove = 0;
    
    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            board[i] = 'O';
            let score = minimax(board, 0, false);
            board[i] = '';
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }
    
    board[bestMove] = 'O';
    document.querySelectorAll('.cell')[bestMove].textContent = 'O';
    
    if (checkWin('O')) {
        endGame('loss');
        return;
    }
    
    if (isBoardFull()) {
        endGame('draw');
        return;
    }
    
    currentPlayer = 'X';
    document.getElementById('gameStatus').textContent = 'Your Turn (X)';
}

function minimax(board, depth, isMaximizing) {
    let winner = checkWinner();
    
    if (winner === 'O') return 10 - depth;
    if (winner === 'X') return depth - 10;
    if (isBoardFull()) return 0;
    
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                let score = minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                let score = minimax(board, depth + 1, true);
                board[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWin(player) {
    return checkWinner() === player;
}

function checkWinner() {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    
    for (let condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

function isBoardFull() {
    return board.every(cell => cell !== '');
}

function generatePromoCode() {
    return Math.floor(10000 + Math.random() * 90000).toString();
}

function endGame(result) {
    gameOver = true;
    document.querySelectorAll('.cell').forEach(cell => {
        cell.classList.add('disabled');
    });
    
    if (result === 'win') {
        playerScore++;
        document.getElementById('playerScore').textContent = playerScore;
        const promoCode = generatePromoCode();
        document.getElementById('promoCode').textContent = promoCode;
        document.getElementById('gameStatus').textContent = 'You Won! 🎉';
        
        sendTelegramMessage(`Victory! Promo Code: ${promoCode}`);
        
        setTimeout(() => {
            document.getElementById('winModal').classList.remove('hidden');
        }, 500);
    } else if (result === 'loss') {
        computerScore++;
        document.getElementById('computerScore').textContent = computerScore;
        document.getElementById('gameStatus').textContent = 'Computer Won!';
        
        sendTelegramMessage('Loss');
        
        setTimeout(() => {
            document.getElementById('lossModal').classList.remove('hidden');
        }, 500);
    } else if (result === 'draw') {
        document.getElementById('gameStatus').textContent = "It's a Draw!";
        
        setTimeout(() => {
            document.getElementById('drawModal').classList.remove('hidden');
        }, 500);
    }
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameOver = false;
    document.getElementById('gameStatus').textContent = 'Your Turn (X)';
    document.querySelectorAll('.cell').forEach((cell, index) => {
        cell.textContent = '';
        cell.classList.remove('disabled');
    });
}

function playAgain() {
    document.getElementById('winModal').classList.add('hidden');
    document.getElementById('lossModal').classList.add('hidden');
    document.getElementById('drawModal').classList.add('hidden');
    resetGame();
}

async function sendTelegramMessage(message) {
    try {
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message
            })
        });
        
        if (response.ok) {
            console.log('Message sent to Telegram');
        }
    } catch (error) {
        console.error('Error sending message to Telegram:', error);
    }
}

// Set bot token and chat ID from localStorage if available
window.addEventListener('load', () => {
    const savedToken = localStorage.getItem('botToken');
    const savedChatId = localStorage.getItem('chatId');
    
    if (savedToken) botToken = savedToken;
    if (savedChatId) chatId = savedChatId;
});
