require('./keep_alive.js');
require('dotenv').config(); 
// استدعاء كافة الأدوات اللازمة للتصميم الاحترافي والزراير
const { 
    Client, 
    GatewayIntentBits, 
    EmbedBuilder, 
    ActionRowBuilder, 
    ButtonBuilder, 
    ButtonStyle 
} = require('discord.js');

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ] 
});

// تشغيل البوت وضبط الحالة (Activity)
client.once('clientReady', () => {
    console.log(`🚀 Bot is online and ready! Logged in as: ${client.user.tag}`);
    
    // الحالة تظهر الآن كـ: Watching 🌐 berlingoestore.com
    client.user.setActivity('🌐 berlingoestore.com', { type: 3 }); 
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // --- 1. الرد التلقائي على السلام ---
    if (message.content === 'السلام عليكم') {
        return message.reply('وعليكم السلام تفضل 🤍');
    }

    // --- 2. أمر الترحيب العادي ---
    if (message.content === '!hello') {
        return message.reply('أهلاً بك في سيرفر **Berlin Store**! إزاي أقدر أساعدك؟ 🎮');
    }

    // --- 3. أمر الموقع الاحترافي (العرض الفخم) ---
    if (message.content === '!store' || message.content === 'الموقع') {
        
        // تصميم الرسالة المدمجة (Embed)
        const storeEmbed = new EmbedBuilder()
            .setColor('#2b2d31') // لون دارك فخم
            .setTitle('🌐 متجر Berlin Store')
            .setDescription('أهلاً بك في وجهتك الأولى لأحدث منتجات الجيمنج وبطاقات الشحن! 🎮\n\n✨ تصفح عروضنا الحصرية واكتشف أفضل الأسعار التنافسية.\n\n👇 **اضغط على الزر بالأسفل لزيارة الموقع الآن** 👇')
            .setThumbnail('hhttps://www.berlingoestore.com/images/BerlinStorefff.png') // صورة مصغرة جذابة
            .setFooter({ text: 'Berlin Store - العبها صح', iconURL: 'https://www.berlingoestore.com/images/BerlinStorefff.png' }) // شعار المتجر في الفوتر
            .setTimestamp();

        // تصميم الزر التفاعلي
        const storeButton = new ButtonBuilder()
            .setLabel('زيارة المتجر 🛒')
            .setURL('https://www.berlingoestore.com/')
            .setStyle(ButtonStyle.Link);

        // وضع الزر في صف واحد
        const row = new ActionRowBuilder().addComponents(storeButton);

        // إرسال الرد
        return message.reply({ 
            embeds: [storeEmbed], 
            components: [row] 
        });
    }
});

client.login(process.env.TOKEN);