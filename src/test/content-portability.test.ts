import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
function filesIn(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = resolve(directory, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
}
const sourceFiles = filesIn(resolve(root, "src")).filter(
  (path) => /\.(tsx?|css)$/.test(path) && !path.includes("/test/") && !path.endsWith("routeTree.gen.ts"),
);

describe("content survives a repository remix", () => {
  it("keeps every local media file in the repository", () => {
    const tracked = new Set(execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0"));
    const media = [...filesIn(resolve(root, "src/assets/local")), ...filesIn(resolve(root, "public"))]
      .filter((path) => /\.(webp|png|jpe?g|svg|ico|mp4|pdf)$/i.test(path));
    expect(media.length).toBeGreaterThan(0);
    expect(media.filter((path) => !tracked.has(relative(root, path)))).toEqual([]);
  });

  it("resolves every bundled asset import to a nonempty local file", () => {
    const assets = sourceFiles.flatMap((path) => {
      const source = readFileSync(path, "utf8");
      return [...source.matchAll(/["'](@\/assets\/[^"']+)["']/g)].map((match) => match[1]);
    });
    expect(assets.length).toBeGreaterThan(0);
    for (const asset of assets) {
      if (!asset) throw new Error("Missing asset path");
      const path = resolve(root, "src", asset.slice(2).split("?")[0] ?? "");
      expect(existsSync(path), asset).toBe(true);
      expect(statSync(path).size, asset).toBeGreaterThan(0);
    }
  });

  it("does not depend on temporary files or another project's media storage", () => {
    const dependencies = sourceFiles.filter((path) =>
      /\.asset\.json|https?:\/\/[^\s"'`]*(?:storage\.googleapis\.com|supabase\.co\/storage|lovable\.app\/.*\.(?:webp|png|mp4))|["']\/tmp\/|["']\/mnt\/(?:user-uploads|documents)\//i
        .test(readFileSync(path, "utf8")),
    );
    expect(dependencies.map((path) => relative(root, path))).toEqual([]);
  });
});