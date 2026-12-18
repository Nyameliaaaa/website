export type IsNullable<T> = T | null | undefined;

export type GETArray<T> = {
	data: T[];
};

export interface FieldInfo {
	maxLength?: number;
	required: boolean;
}

export type FormInfo = Record<string, FieldInfo>;
