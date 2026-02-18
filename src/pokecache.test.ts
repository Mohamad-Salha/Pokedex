import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
	{
		key: "https://example.com",
		val: "testdata",
		interval: 500, // 1/2 second
	},
	{
		key: "https://example.com/path",
		val: "moretestdata",
		interval: 1000, // 1 second
	},
])("Test Caching $interval ms", async ({ key, val, interval }) => {
	const cache = new Cache(interval);

	// Add to cache
	cache.add(key, val);

	// Should retrieve from cache
	const cached = cache.get(key);
	expect(cached).toBe(val);

	// Wait for cache to expire
	await new Promise((resolve) => setTimeout(resolve, interval + 100));

	// Should be reaped (deleted)
	const reaped = cache.get(key);
	expect(reaped).toBe(undefined);

	// Clean up
	cache.stopReapLoop();
});

test("Cache stores and retrieves values", () => {
	const cache = new Cache(10000); // 10 seconds

	cache.add("key1", "value1");
	cache.add("key2", { data: "complex object" });
	cache.add("key3", 42);

	expect(cache.get("key1")).toBe("value1");
	expect(cache.get("key2")).toEqual({ data: "complex object" });
	expect(cache.get("key3")).toBe(42);

	cache.stopReapLoop();
});

test("Cache returns undefined for missing keys", () => {
	const cache = new Cache(10000);

	expect(cache.get("nonexistent")).toBe(undefined);

	cache.stopReapLoop();
});

test("Cache reap loop cleans up old entries", async () => {
	const cache = new Cache(200); // 200ms

	cache.add("key1", "value1");
	cache.add("key2", "value2");

	// Should exist immediately
	expect(cache.get("key1")).toBe("value1");
	expect(cache.get("key2")).toBe("value2");

	// Wait for entries to expire (wait longer to ensure reap has run)
	await new Promise((resolve) => setTimeout(resolve, 450));

	// Should be reaped
	expect(cache.get("key1")).toBe(undefined);
	expect(cache.get("key2")).toBe(undefined);

	cache.stopReapLoop();
});
