import { describe, expect, it } from "vitest";
import { getRathUserAgent } from "../src/utils/rath-user-agent.ts";

describe("getRathUserAgent", () => {
	it("formats the Rath user agent", () => {
		const runtime = process.versions.bun ? `bun/${process.versions.bun}` : `node/${process.version}`;
		const userAgent = getRathUserAgent("1.2.3");

		expect(userAgent).toBe(`rath/1.2.3 (${process.platform}; ${runtime}; ${process.arch})`);
		expect(userAgent).toMatch(/^rath\/[^\s()]+ \([^;()]+;\s*[^;()]+;\s*[^()]+\)$/);
	});
});
