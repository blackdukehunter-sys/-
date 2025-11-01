const { Telegraf } = require('telegraf');
const express = require('express');
const path = require('path');

const CONFIG = {
    PORT: process.env.PORT || 3000,
    BOT_TOKEN: '8567384212:AAElUon-xa3z862TwTrmEtndHiLCJNiJ0Tw',
    WEB_APP_URL: process.env.WEB_APP_URL || 'https://your-app.herokuapp.com'
};

const app = express();
const bot = new Telegraf(CONFIG.BOT_TOKEN);

// Middleware - ИСПРАВЛЕНО пути
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты - ИСПРАВЛЕНО пути
app.get('/', (req, res) => {
    console.log('📄 Serving index.html from public folder');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'FSOCIETY Bot', 
        timestamp: new Date().toISOString()
    });
});

bot.command('start', (ctx) => {
    const welcomeMessage = `🔥 *FSOCIETY DDoS Tool v2.0* 🔥

*Hello, friend...*

🚀 *Real HTTP Requests:*
• GET/POST Requests
• Concurrent Attacks
• Real-time Monitoring
• Connection Pooling

*Commands:*
/start - Show this message  
/web - Open Web App`;

    ctx.reply(welcomeMessage, {
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [
                [{
                    text: '🚀 LAUNCH FSOCIETY',
                    web_app: { url: CONFIG.WEB_APP_URL }
                }]
            ]
        }
    });
});

bot.command('web', (ctx) => {
    ctx.reply(`🌐 *Opening FSOCIETY Web App...*`, {
        parse_mode: 'Markdown',
        reply_markup: {
            inline_keyboard: [[
                {
                    text: '🔥 OPEN FSOCIETY',
                    web_app: { url: CONFIG.WEB_APP_URL }
                }
            ]]
        }
    });
});

// Установка команд меню
bot.telegram.setMyCommands([
    { command: 'start', description: 'Start the FSOCIETY bot' },
    { command: 'web', description: 'Open Web App' }
]);

// Обработка ошибок
bot.catch((err, ctx) => {
    console.error(`❌ Bot error:`, err);
});

// Запуск сервера
app.listen(CONFIG.PORT, () => {
    console.log('╔══════════════════════════════════════╗');
    console.log('║           🔥 FSOCIETY BOT           ║');
    console.log('╚══════════════════════════════════════╝');
    console.log(`🌐 Web Server: http://localhost:${CONFIG.PORT}`);
    console.log(`🤖 Bot Token: ${CONFIG.BOT_TOKEN.substring(0, 10)}...`);
    console.log(`🌍 Web App URL: ${CONFIG.WEB_APP_URL}`);
    console.log(`📁 Public dir: ${path.join(__dirname, 'public')}`);
    console.log('🚀 Starting Telegram Bot...');
});

// Запуск бота
bot.launch().then(() => {
    console.log('✅ Telegram Bot successfully started!');
    console.log('📋 Available commands:');
    console.log('   /start - Start the bot');
    console.log('   /web - Open Web App');
    console.log('');
    console.log('💡 Open in browser: http://localhost:' + CONFIG.PORT);
}).catch(err => {
    console.error('❌ Failed to start bot:', err);
    process.exit(1);
});

// Graceful shutdown
process.once('SIGINT', () => {
    console.log('\n🛑 Shutting down gracefully...');
    bot.stop('SIGINT');
    process.exit(0);
});

process.once('SIGTERM', () => {
    console.log('\n🛑 Received SIGTERM, shutting down...');
    bot.stop('SIGTERM');
    process.exit(0);
});