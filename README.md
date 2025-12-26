# Tic Tac Toe Game with Telegram Bot Notifications

A beautiful, elegant Tic Tac Toe game designed for women aged 25-40, featuring AI opponent and Telegram bot integration for win/loss notifications!

## 🎮 Features

- **Beautiful UI**: Modern design with gradient colors and smooth animations targeting female demographic
- **Smart AI**: Uses minimax algorithm for optimal computer moves
- **Promo Codes**: Generate random 5-digit discount codes on winning
- **Telegram Integration**: Send game results to Telegram bot
- **Score Tracking**: Keep track of wins and losses
- **Responsive Design**: Works on desktop and mobile devices

## 📁 Project Structure

```
simpleTicTacGameplustgbot/
├── game/
│   ├── index.html       # Game interface
│   ├── style.css        # Beautiful styling
│   └── script.js        # Game logic & AI
├── bot/
│   └── bot.py          # Telegram bot setup
└── task.txt            # Task requirements
```

## 🚀 Quick Start

### 1. Deploy the Game (Free Options)

**Option A: GitHub Pages**
1. Create a GitHub repository
2. Push the `game/` folder contents to the repo
3. Go to Settings > Pages > Enable GitHub Pages
4. Your game will be at `https://yourusername.github.io/repo-name/`

**Option B: Vercel (Recommended)**
1. Sign up at [vercel.com](https://vercel.com)
2. Connect your GitHub repo
3. Deploy with one click - your game will be live instantly

**Option C: Netlify**
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop the `game/` folder or connect GitHub
3. Your game goes live automatically

**Option D: Local Development**
```bash
# Simple Python HTTP Server
cd game
python -m http.server 8000
# Visit http://localhost:8000
```

### 2. Set Up Telegram Bot

1. **Create your Telegram bot:**
   - Open Telegram and find `@BotFather`
   - Send `/newbot`
   - Follow the instructions
   - Copy your **Bot Token**

2. **Get your Chat ID:**
   - Send `/start` to your new bot
   - The bot will respond with your Chat ID
   - Save it

3. **Update game configuration:**
   - In `game/script.js`, replace:
     - `'YOUR_BOT_TOKEN_HERE'` with your actual bot token
     - `'YOUR_CHAT_ID_HERE'` with your chat ID
   
   Alternatively, use the browser console to set:
   ```javascript
   localStorage.setItem('botToken', 'YOUR_TOKEN');
   localStorage.setItem('chatId', 'YOUR_CHAT_ID');
   ```

4. **Run the bot (optional, for debugging):**
   ```bash
   pip install python-telegram-bot
   cd bot
   # Update bot.py with your token
   python bot.py
   ```

## 🎯 How to Play

1. Click on any empty cell to place your X
2. The AI (Computer) will automatically play as O
3. Get 3 in a row to win!
4. **Win**: Get a promo code and a Telegram message
5. **Loss**: Get a Telegram message and try again
6. **Draw**: Play another round

## 🎨 Design Features

- **Color Palette**: Soft purples, pinks, and whites
- **Typography**: Modern, clean fonts
- **Animations**: Smooth hover effects and transitions
- **Responsive**: Works perfectly on phones and tablets
- **Accessibility**: High contrast and easy-to-read text

## 📱 Responsive Breakpoints

- Desktop: Full experience with all features
- Tablet: Adjusted layout and touch-friendly buttons
- Mobile: Optimized for small screens

## 🤖 AI Algorithm

The game uses the **Minimax** algorithm with the following scoring:
- Computer win: +10
- Player win: -10
- Draw: 0
- Depth penalty applied to encourage faster wins

This ensures the computer plays optimally!

## 🔧 Customization

### Change Colors
Edit `style.css`:
```css
/* Primary color - currently purple */
--primary: #c85cd6;
/* Background gradient colors */
background: linear-gradient(135deg, #f5e6f0 0%, #e8d5e8 50%, #f0e6f5 100%);
```

### Change Promo Code Format
In `script.js`, modify the `generatePromoCode()` function:
```javascript
function generatePromoCode() {
    // Change format as needed
    return Math.floor(10000 + Math.random() * 90000).toString();
}
```

### Change Telegram Messages
In `script.js`, modify the `sendTelegramMessage()` calls:
```javascript
sendTelegramMessage('Your custom message here!');
```

## 🐛 Troubleshooting

**Q: Messages not sending to Telegram?**
- A: Make sure you have the correct Bot Token and Chat ID
- The bot token must start with a number
- Chat ID must be numeric (can be negative)

**Q: Game not responsive on mobile?**
- A: Check browser viewport settings - should include `meta name="viewport"`

**Q: AI playing too fast?**
- A: Adjust the delay in `computerMove()` function (currently 500ms)

## 📝 Files Explained

### index.html
Contains the game board UI with modals for win/loss/draw states

### style.css
Beautiful styling with:
- Gradient backgrounds
- Smooth animations
- Responsive grid layout
- Modal dialogs

### script.js
Game logic including:
- Board state management
- Player moves
- Computer AI (Minimax algorithm)
- Win/loss/draw detection
- Telegram API integration
- Promo code generation

### bot.py
Optional Telegram bot that:
- Listens for game notifications
- Sends congratulations messages
- Displays chat ID for setup

## 🎁 Free Deployment Links

After deploying, share your game link! Example:
- GitHub Pages: `https://yourusername.github.io/simpleTicTacGame`
- Vercel: `https://tictactoe.vercel.app`
- Netlify: `https://tictactoe.netlify.app`

## 📞 Support

For Telegram API issues: https://core.telegram.org/bots/api
For bot creation: https://t.me/botfather

## 🎉 Enjoy!

The game is ready to play! Deploy it and start winning promo codes! 🏆

---

**Note:** Remember to replace `YOUR_BOT_TOKEN_HERE` and `YOUR_CHAT_ID_HERE` with your actual Telegram bot credentials before deploying!
