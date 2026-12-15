export type SerializedDate<T> = {
	[K in keyof T]: T[K] extends Date ? string : T[K] extends Date | null ? string | null : T[K];
};

export const serializeDates = <T extends Record<string, unknown>>(obj: T): SerializedDate<T> => {
	const result = {} as Record<string, unknown>;

	for (const key in obj) {
		const value = obj[key];
		result[key] = value instanceof Date ? value.toISOString() : value;
	}

	return result as SerializedDate<T>;
};
