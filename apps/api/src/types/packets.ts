import { AskRow, GuestbookRow, POSTGuestbookIDReport, POSTMessage } from '@website/contracts';

export enum PacketType {
	Report,
	GuestbookEntry,
	Message,
	Ask,
}

export interface PacketBase<T extends PacketType, D> {
	type: T;
	workerUrl?: string;
	data: D;
}

export type GuestbookEntryPacket = PacketBase<PacketType.GuestbookEntry, GuestbookRow>;
export type AskPacket = PacketBase<PacketType.Ask, AskRow>;
export type ReportPacket = PacketBase<
	PacketType.Report,
	{
		report: Omit<POSTGuestbookIDReport, 'turnstileToken'>;
		offendingEntry: GuestbookRow;
	}
>;

export type MessagePacket = PacketBase<PacketType.Message, Omit<POSTMessage, 'turnstileToken'>>;

export type Packet = GuestbookEntryPacket | ReportPacket | MessagePacket | AskPacket;
