import { APP_COMMAND } from "../config.ts";

export function getRathUserAgent(version: string): string {
	const runtime = process.versions.bun ? `bun/${process.versions.bun}` : `node/${process.version}`;
	return `${APP_COMMAND}/${version} (${process.platform}; ${runtime}; ${process.arch})`;
}
