const { Telegraf } = require('telegraf');// ضع التوكن الخاص بك هنا بين العلامتين
const bot = new Telegraf('ضع_التوكن_هنا');

bot.start((ctx) => ctx.reply('البوت يعمل بنجاح!'));
bot.help((ctx) => ctx.reply('أنا بوت بسيط، كيف يمكنني مساعدتك؟'));
bot.launch();

console.log('Bot is running...');
