const { EmbedBuilder } = require('discord.js');
const config = require('../config.json');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    try {
      // Auto assign Unregistered role
      const unregisteredRole = member.guild.roles.cache.get(config.unregisteredRoleId);
      if (unregisteredRole) {
        await member.roles.add(unregisteredRole);
      }

      // Send registration panel embed to registration channel
      const registrationChannel = member.guild.channels.cache.get(config.registrationChannelId);
      if (registrationChannel) {
        const embed = new EmbedBuilder()
          .setTitle('New Member Registration')
          .setColor(0x0099ff)
          .addFields(
            { name: 'Username', value: member.user.username, inline: true },
            { name: 'User ID', value: member.user.id, inline: true },
            { name: 'Account Created', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:F>`, inline: false },
            { name: 'Joined Server', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: false }
          )
          .setThumbnail(member.user.displayAvatarURL())
          .setTimestamp();

        await registrationChannel.send({ embeds: [embed] });
      }
    } catch (error) {
      console.error('Error in guildMemberAdd event:', error);
    }
  },
};
