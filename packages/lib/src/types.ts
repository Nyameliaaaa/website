export type SerializedDate<T> = {
    [K in keyof T]: T[K] extends Date ? string : T[K] extends Date | null ? string | null : T[K];
};
export type IsNullable<T> = T | null | undefined;

export type GETArray<T> = {
	data: T[];
};
