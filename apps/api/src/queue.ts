import { Packet, PacketType } from '$/types/packets';
import { sendNtfy } from '$/lib/ntfy';

export const queue: ExportedHandlerQueueHandler<Cloudflare.Env, Packet> = async (batch, env) => {
	for (const message of batch.messages) {
		const { body } = message;

		switch (body.type) {
			case PacketType.GuestbookEntry: {
				const { data } = body;
				await sendNtfy(env, {
					title: 'new guestbook note',
					message: `${data.name}: ${data.message}`,
					priority: 'default',
					tags: ['pencil2'],
					click: `https://admin.nyamelia.workers.dev/app/guestbook#${data.id}`,
				});

				message.ack();
				break;
			}

			case PacketType.Report: {
				const { data } = body;
				await sendNtfy(env, {
					title: 'guestbook note reported',
					message: `on "${data.offendingEntry.name}'s note": ${data.report.message}`,
					priority: 'high',
					tags: ['warning'],
					click: `https://admin.nyamelia.workers.dev/app/guestbook#${data.offendingEntry.id}`,
				});

				message.ack();
				break;
			}

			case PacketType.Message: {
				const { data } = body;
				await sendNtfy(env, {
					title: 'new message',
					message: `${data.name}: ${data.subject}`,
					priority: 'default',
					tags: ['email'],
					click: `https://admin.nyamelia.workers.dev/app/messages`,
				});

				message.ack();
				break;
			}

			case PacketType.Ask: {
				const { data } = body;
				await sendNtfy(env, {
					title: 'new question',
					message: `${data.name}: ${data.message}`,
					priority: 'default',
					tags: ['question'],
					click: `https://admin.nyamelia.workers.dev/app/asks`,
				});

				message.ack();
				break;
			}
		}
	}
};
