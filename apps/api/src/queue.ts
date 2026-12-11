import { Packet, PacketType } from '$/types/packets';
import {
	ActionRowBuilder,
	ButtonBuilder,
	ContainerBuilder,
	SeparatorBuilder,
	TextDisplayBuilder,
} from '@discordjs/builders';
import { REST } from '@discordjs/rest';
import { COLOR_VALUES } from '@website/lib';
import { ButtonStyle } from 'discord-api-types/payloads/v10';
import { Routes } from 'discord-api-types/rest/v10';

export const queue: ExportedHandlerQueueHandler<Cloudflare.Env, Packet> = async (batch, env) => {
	const rest = new REST({ version: '10' }).setToken(env.DISCORD_TOKEN);

	for (const message of batch.messages) {
		const { body } = message;

		switch (body.type) {
			case PacketType.GuestbookEntry: {
				const { data } = body;

				message.ack();
				break;
			}

			case PacketType.Report: {
				const { data } = body;

				message.ack();
				break;
			}

			case PacketType.Message: {
				const { data } = body;

				message.ack();
				break;
			}

			case PacketType.Ask: {
				const { data } = body;

				message.ack();
				break;
			}
		}
	}
};
