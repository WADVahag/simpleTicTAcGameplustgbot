import logging
from telegram import Update
from telegram.ext import Application, CommandHandler, ContextTypes
from telegram.constants import ParseMode

# Enable logging
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)

logger = logging.getLogger(__name__)

# Replace with your actual bot token
BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send a message when the command /start is issued."""
    user = update.effective_user
    await update.message.reply_html(
        rf"Hi {user.mention_html()}! 👋" + "\n\n"
        "I'm your Tic Tac Toe game bot! I'll send you updates about game results.\n\n"
        "🎮 Play the game here: [Link will be provided]\n\n"
        "Your Chat ID for setup: `{}`".format(update.effective_chat.id),
        parse_mode=ParseMode.HTML
    )

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send a message when the command /help is issued."""
    help_text = (
        "Welcome to Tic Tac Toe Bot! 🎮\n\n"
        "Available commands:\n"
        "/start - Start the bot\n"
        "/help - Show this help message\n"
        "/chatid - Get your chat ID\n\n"
        "How to set up:\n"
        "1. Send /chatid to get your Chat ID\n"
        "2. Update the game with your Bot Token and Chat ID\n"
        "3. Start playing!\n\n"
        "When you win, you'll receive a promo code here! 🎉"
    )
    await update.message.reply_text(help_text)

async def chatid_command(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Send user's chat ID."""
    chat_id = update.effective_chat.id
    await update.message.reply_html(
        f"Your Chat ID is: <code>{chat_id}</code>\n\n"
        "Use this ID in the game configuration."
    )

async def message_handler(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Handle incoming messages."""
    message = update.message.text.lower()
    
    if 'victory' in message or 'promo' in message:
        await update.message.reply_text(
            "🎉 Congratulations on winning! Enjoy your discount code!"
        )
    elif 'loss' in message or 'proigrysh' in message:
        await update.message.reply_text(
            "💪 Better luck next time! Keep playing to win amazing prizes!"
        )

def main() -> None:
    """Start the bot."""
    # Create the Application
    application = Application.builder().token(BOT_TOKEN).build()

    # on different commands - answer in Telegram
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("help", help_command))
    application.add_handler(CommandHandler("chatid", chatid_command))

    # Run the bot
    application.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == '__main__':
    print("Starting Telegram Bot...")
    print("1. Replace 'YOUR_BOT_TOKEN_HERE' with your actual bot token")
    print("2. Run the bot: python bot.py")
    main()
