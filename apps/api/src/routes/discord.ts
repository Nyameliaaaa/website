import { createDb, schema } from '$/db';
import { EPHEMERAL } from '$/lib/consts';
import { disableDelete } from '$/lib/helpers';
import { isLabel, isSlashCommand, isTextInput } from '$/types/discord';
import {
	ContainerBuilder,
	LabelBuilder,
	ModalBuilder,
	SlashCommandBuilder,
	TextDisplayBuilder,
} from '@discordjs/builders';
import { REST } from '@discordjs/rest';
import { env } from 'cloudflare:workers';
import {
	isMessageComponentButtonInteraction,
	isMessageComponentInteraction,
	isModalSubmitInteraction,
} from 'discord-api-types/utils/v10';
import {
	type APIInteraction,
	ApplicationIntegrationType,
	InteractionContextType,
	InteractionResponseType,
	InteractionType,
	TextInputStyle,
} from 'discord-api-types/payloads/v10';
import { Routes } from 'discord-api-types/rest/v10';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import discordVerify from 'hono-discord-verify';
import { asks } from '@website/schema';
import { isFormEnabled, toggleFormEnabled } from '$/lib/predicates';

const discord = new Hono<{ Bindings: Cloudflare.Env }>();
const db = createDb(env.NYAMELIA_SERVICES);
const guestbookEntries = schema.guestbookEntries;
const statuses = schema.statuses;

discord.post('/', discordVerify(env.DISCORD_PUBLIC_KEY), async c => {
	const body = await c.req.json<APIInteraction>();
	const rest = new REST({ version: '10' }).setToken(c.env.DISCORD_TOKEN);

	if (body.type === InteractionType.Ping) {
		return c.json({ type: InteractionResponseType.Pong });
	}

	if (isMessageComponentInteraction(body) && isMessageComponentButtonInteraction(body)) {
		const [namespace, action, id] = body.data.custom_id.split(':');

		switch (namespace) {
			case 'guestbookEntry': {
				switch (action) {
					case 'reply': {
						const modal = new ModalBuilder()
							.setCustomId(`guestbookReply:${id}`)
							.setTitle('reply')
							.addLabelComponents([
								new LabelBuilder()
									.setLabel('reply')
									.setTextInputComponent(component =>
										component
											.setCustomId('guestbookReply.replyText')
											.setRequired()
											.setPlaceholder(':3')
											.setStyle(TextInputStyle.Paragraph)
									),
							]);

						return c.json({
							type: InteractionResponseType.Modal,
							data: modal.toJSON(),
						});
					}

					case 'delete': {
						try {
							await db.delete(guestbookEntries).where(eq(guestbookEntries.id, Number(id)));

							c.executionCtx.waitUntil(
								Promise.all([
									rest.patch(Routes.webhookMessage(body.application_id, body.token), {
										body: {
											components: [
												new ContainerBuilder().addTextDisplayComponents(
													new TextDisplayBuilder().setContent('this note was deleted!')
												),
												...(body.message.components?.map(disableDelete) ?? []),
											],
										},
									}),
									rest.post(Routes.webhook(body.application_id, body.token), {
										body: { content: `deleted #${id} ^^`, flags: EPHEMERAL },
									}),
								])
							);

							return c.json({ type: InteractionResponseType.DeferredMessageUpdate });
						} catch (e) {
							console.error(e);
							return c.json({
								type: InteractionResponseType.ChannelMessageWithSource,
								data: {
									flags: EPHEMERAL,
									content: 'something went wrong :(',
								},
							});
						}
					}
				}
				break;
			}

			case 'ask': {
				switch (action) {
					case 'answer': {
						const modal = new ModalBuilder()
							.setCustomId(`askAnswer:${id}`)
							.setTitle('answer')
							.addLabelComponents([
								new LabelBuilder()
									.setLabel('answer')
									.setTextInputComponent(component =>
										component
											.setCustomId('askAnswer.answerText')
											.setRequired()
											.setPlaceholder(':3')
											.setStyle(TextInputStyle.Paragraph)
									),
							]);

						return c.json({
							type: InteractionResponseType.Modal,
							data: modal.toJSON(),
						});
					}

					case 'delete': {
						try {
							await db.delete(asks).where(eq(asks.id, Number(id)));

							c.executionCtx.waitUntil(
								Promise.all([
									rest.patch(Routes.webhookMessage(body.application_id, body.token), {
										body: {
											components: [
												new ContainerBuilder().addTextDisplayComponents(
													new TextDisplayBuilder().setContent('this question was deleted!')
												),
												...(body.message.components?.map(disableDelete) ?? []),
											],
										},
									}),
									rest.post(Routes.webhook(body.application_id, body.token), {
										body: { content: `deleted #${id} ^^`, flags: EPHEMERAL },
									}),
								])
							);

							return c.json({ type: InteractionResponseType.DeferredMessageUpdate });
						} catch (e) {
							console.error(e);
							return c.json({
								type: InteractionResponseType.ChannelMessageWithSource,
								data: {
									flags: EPHEMERAL,
									content: 'something went wrong :(',
								},
							});
						}
					}
				}
				break;
			}
		}
	} else if (isModalSubmitInteraction(body)) {
		const [modal, id] = body.data.custom_id.split(':');

		switch (modal) {
			case 'guestbookReply': {
				const reply = body.data.components.find(
					x => isLabel(x) && x.component.custom_id === 'guestbookReply.replyText'
				);

				if (isLabel(reply) && isTextInput(reply.component)) {
					try {
						await db
							.update(guestbookEntries)
							.set({ ameliaReply: reply.component.value })
							.where(eq(guestbookEntries.id, Number(id)));

						return c.json({
							type: InteractionResponseType.ChannelMessageWithSource,
							data: {
								flags: EPHEMERAL,
								content: 'replied :p',
							},
						});
					} catch (e) {
						console.error(e);

						return c.json({
							type: InteractionResponseType.ChannelMessageWithSource,
							data: {
								flags: EPHEMERAL,
								content: 'something went wrong :(',
							},
						});
					}
				}
				break;
			}

			case 'askAnswer': {
				const reply = body.data.components.find(x => isLabel(x) && x.component.custom_id === 'askAnswer.answerText');

				if (isLabel(reply) && isTextInput(reply.component)) {
					try {
						await db
							.update(asks)
							.set({ answer: reply.component.value, answeredAt: new Date() })
							.where(eq(asks.id, Number(id)));

						return c.json({
							type: InteractionResponseType.ChannelMessageWithSource,
							data: {
								flags: EPHEMERAL,
								content: 'answered :p',
							},
						});
					} catch (e) {
						console.error(e);

						return c.json({
							type: InteractionResponseType.ChannelMessageWithSource,
							data: {
								flags: EPHEMERAL,
								content: 'something went wrong :(',
							},
						});
					}
				}
				break;
			}
		}
	} else if (isSlashCommand(body)) {
		switch (body.data.name) {
			case 'status': {
				const text = body.data?.options?.[0] ?? '';

				if (text && 'value' in text) {
					await db.insert(statuses).values({ text: text.value.toString() });
				}

				return c.json({
					type: InteractionResponseType.ChannelMessageWithSource,
					data: {
						flags: EPHEMERAL,
						content: 'added status :3',
					},
				});
			}

			case 'toggle-form': {
				const form = body.data?.options?.[0] ?? '';

				if (form && 'value' in form) {
					await toggleFormEnabled(form.value.toString());
					const enabled = await isFormEnabled(form.value.toString());
					return c.json({
						type: InteractionResponseType.ChannelMessageWithSource,
						data: {
							flags: EPHEMERAL,
							content: `${enabled ? 'enabled' : 'disabled'} ${form.value}`,
						},
					});
				}

				return c.json({
					type: InteractionResponseType.ChannelMessageWithSource,
					data: {
						flags: EPHEMERAL,
						content: 'its broken!',
					},
				});
			}
		}
	}

	return c.json({ error: 'UNKNOWN', description: "how'd this happen" }, 422);
});

discord.get('/pushCommands', async c => {
	const key = c.req.query('key');
	const appID = c.req.query('id');

	if (key !== c.env.DISCORD_PUBLIC_KEY) {
		return c.json({ error: 'MISSING_PARAMS', description: 'you forgot the publicKey' }, 403);
	}

	if (!appID) {
		return c.json({ error: 'MISSING_PARAMS', description: 'you forgot the appID' }, 422);
	}

	const rest = new REST({ version: '10' }).setToken(c.env.DISCORD_TOKEN);

	const commands = [
		new SlashCommandBuilder()
			.setName('status')
			.setDescription('add a status!')
			.setContexts(InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel)
			.setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
			.addStringOption(option => option.setName('text').setDescription('the status text :p')),
		new SlashCommandBuilder()
			.setName('toggle-form')
			.setDescription('toggle a form!')
			.setContexts(InteractionContextType.BotDM, InteractionContextType.Guild, InteractionContextType.PrivateChannel)
			.setIntegrationTypes(ApplicationIntegrationType.GuildInstall, ApplicationIntegrationType.UserInstall)
			.addStringOption(option => option.setName('form').setDescription('the form to toggle').setAutocomplete(true)),
	];

	await rest.put(Routes.applicationCommands(appID), { body: commands });

	return c.json({ success: true }, 202);
});

export default discord;
