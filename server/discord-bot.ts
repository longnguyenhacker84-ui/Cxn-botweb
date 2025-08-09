import { Client, GatewayIntentBits, Message, EmbedBuilder } from 'discord.js';
import { storage } from './storage.js';

const DISCORD_TOKEN = 'MTQwMzQ2NTg3NDcxODk4MjE2NA.GY_zjs.MOgPVjNpl2hNPUfkJqw1-PacRFrq_aetVzHa-U';
const GUILD_ID = '1402646781229269134'; // Server ID
const NOTIFICATION_CHANNEL_ID = '1403480237152538684'; // Channel to send notifications

export class DiscordBot {
  private client: Client;
  private isReady = false;

  constructor() {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
      ],
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.client.once('ready', () => {
      console.log(`✅ Discord bot logged in as ${this.client.user?.tag}`);
      this.isReady = true;
    });

    this.client.on('messageCreate', async (message: Message) => {
      if (message.author.bot) return;

      await this.handleMessage(message);
    });

    this.client.on('error', (error) => {
      console.error('❌ Discord bot error:', error);
    });
  }

  private async handleMessage(message: Message) {
    const content = message.content.trim();

    // Handle !givemoney command
    if (content.startsWith('!givemoney ')) {
      await this.handleGiveMoneyCommand(message, content);
    }

    // Handle other commands
    if (content === '!help') {
      await this.handleHelpCommand(message);
    }
  }

  private async handleGiveMoneyCommand(message: Message, content: string) {
    try {
      // Parse command: !givemoney email amount
      const parts = content.split(' ');
      if (parts.length < 3) {
        await message.reply('❌ **Sử dụng:** `!givemoney <email> <số_tiền>`\n**Ví dụ:** `!givemoney user@example.com 100000`');
        return;
      }

      const email = parts[1];
      const amountStr = parts[2];
      const amount = parseInt(amountStr);

      if (isNaN(amount) || amount <= 0) {
        await message.reply('❌ **Số tiền phải là số nguyên dương!**');
        return;
      }

      // Find user by email
      const users = await storage.getUsers();
      const user = users.find((u: any) => u.email === email);

      if (!user) {
        await message.reply(`❌ **Không tìm thấy user với email:** \`${email}\``);
        return;
      }

      // Add money to user's balance
      const newBalance = (user.balance || 0) + amount;
      await storage.updateUser(user.id, { balance: newBalance });

      // Create success embed
      const embed = new EmbedBuilder()
        .setTitle('💰 Nạp tiền thành công!')
        .setColor(0x00FF00)
        .addFields(
          { name: '👤 Khách hàng', value: email, inline: true },
          { name: '💵 Số tiền nạp', value: `${amount.toLocaleString('vi-VN')} VNĐ`, inline: true },
          { name: '💳 Số dư mới', value: `${newBalance.toLocaleString('vi-VN')} VNĐ`, inline: true },
          { name: '👨‍💼 Admin', value: message.author.username, inline: true }
        )
        .setTimestamp();

      await message.reply({ embeds: [embed] });
      
      console.log(`💰 Admin ${message.author.username} added ${amount} VND to ${email}`);
    } catch (error) {
      console.error('Error in givemoney command:', error);
      await message.reply('❌ **Có lỗi xảy ra khi nạp tiền. Vui lòng thử lại.**');
    }
  }

  private async handleHelpCommand(message: Message) {
    const embed = new EmbedBuilder()
      .setTitle('🤖 CxN Store Bot Commands')
      .setDescription('**Danh sách lệnh có sẵn:**')
      .setColor(0x7C3AED)
      .addFields(
        { 
          name: '💰 !givemoney <email> <số_tiền>', 
          value: 'Nạp tiền vào tài khoản khách hàng\n**Ví dụ:** `!givemoney user@gmail.com 100000`', 
          inline: false 
        },
        { 
          name: '❓ !help', 
          value: 'Hiển thị danh sách lệnh này', 
          inline: false 
        }
      )
      .setFooter({ text: 'CxN Store - Gaming Solutions Platform' })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  }

  // Send order notification to Discord
  async sendOrderNotification(orderData: {
    orderId: string;
    customerEmail: string;
    discordId?: string;
    items: Array<{ name: string; option: string; price: number; quantity: number }>;
    totalAmount: number;
  }) {
    if (!this.isReady) {
      console.log('⏳ Discord bot not ready, skipping order notification');
      return;
    }

    try {
      // Get specific guild by ID
      const guild = this.client.guilds.cache.get(GUILD_ID);
      if (!guild) {
        console.log(`❌ Bot is not in guild ${GUILD_ID}`);
        return;
      }

      // Get specific notification channel by ID
      const channel = guild.channels.cache.get(NOTIFICATION_CHANNEL_ID);
      if (!channel || !channel.isTextBased()) {
        console.log(`❌ Notification channel ${NOTIFICATION_CHANNEL_ID} not found or not text-based`);
        return;
      }

      // Create order notification embed
      const itemsText = orderData.items
        .map(item => `• **${item.name}** (${item.option}) - ${item.quantity}x - ${(item.price * item.quantity).toLocaleString('vi-VN')} VNĐ`)
        .join('\n');

      const embed = new EmbedBuilder()
        .setTitle('🛒 ĐƠN HÀNG MỚI!')
        .setColor(0x7C3AED)
        .addFields(
          { name: '🆔 Mã đơn hàng', value: `#${orderData.orderId.slice(0, 8).toUpperCase()}`, inline: true },
          { name: '👤 Email khách hàng', value: orderData.customerEmail, inline: true },
          { name: '💰 Tổng tiền', value: `**${orderData.totalAmount.toLocaleString('vi-VN')} VNĐ**`, inline: true },
          { name: '💬 Discord ID', value: orderData.discordId || 'Chưa cung cấp', inline: true },
          { name: '📦 Chi tiết sản phẩm', value: itemsText, inline: false }
        )
        .setFooter({ text: 'CxN Store - Cần xử lý giao hàng' })
        .setTimestamp();

      // Mention role or specific users if needed
      let messageContent = '🔔 **Có đơn hàng mới cần xử lý!**';
      if (orderData.discordId) {
        messageContent += `\n👤 Khách hàng Discord: <@${orderData.discordId}>`;
      }

      await channel.send({ 
        content: messageContent,
        embeds: [embed] 
      });
      
      console.log(`📢 Order notification sent to Discord channel ${NOTIFICATION_CHANNEL_ID} for order ${orderData.orderId}`);
    } catch (error) {
      console.error('❌ Error sending Discord notification:', error);
    }
  }

  async start() {
    try {
      await this.client.login(DISCORD_TOKEN);
    } catch (error) {
      console.error('❌ Failed to start Discord bot:', error);
    }
  }

  async stop() {
    this.client.destroy();
    console.log('🔌 Discord bot disconnected');
  }
}

// Export singleton instance
export const discordBot = new DiscordBot();