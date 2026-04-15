import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function getEnvVariable(variableName: string) {
	const variable = process.env[variableName];
	if (!variable) {
		throw new Error(`Missing enviroment variable ${variableName}`);
	}

	return variable;
}
