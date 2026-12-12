import { Packet, PacketType } from '$/types/packets';

export const queue: ExportedHandlerQueueHandler<Cloudflare.Env, Packet> = async (batch, env) => {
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
