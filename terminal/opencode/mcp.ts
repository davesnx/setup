// Renders the OpenCode MCP config from agents/mcp.json. The installer links
// mcp.json to ~/.config/opencode/opencode.json, which OpenCode deep-merges with
// opencode.jsonc, and links the machine's profile from hosts/ to host.jsonc,
// which the login shell exports as OPENCODE_CONFIG. OpenCode validates each
// file on its own, so a profile carries complete entries, not partial patches.
import { join } from "node:path";
import { isMain, profiles, readDeclaration, writeIfChanged } from "../../agents/mcp.ts";
import type { LocalServer, Server } from "../../agents/mcp.ts";

type NativeLocal = Omit<LocalServer, "enabled" | "opencodeOnly"> & NonNullable<LocalServer["opencodeOnly"]> & { disabled?: boolean };
export type OpenCodeConfig = { $schema: string; mcp: Record<string, (Server & { enabled: boolean }) | Record<string, NativeLocal>> };

export const target = join(import.meta.dirname, "mcp.json");
export const hostTarget = (profile: string): string => join(import.meta.dirname, "hosts", `${profile}.jsonc`);

export function toOpenCode(servers: Record<string, Server>): OpenCodeConfig {
  const mcp: OpenCodeConfig["mcp"] = {};
  const native: Record<string, NativeLocal> = {};
  for (const [name, server] of Object.entries(servers)) {
    if (server.type === "local" && server.opencodeOnly) {
      const { opencodeOnly, enabled, ...local } = server;
      native[name] = { ...local, ...opencodeOnly };
      if (enabled === false) native[name].disabled = true;
    } else {
      mcp[name] = { ...server, enabled: server.enabled ?? true };
    }
  }
  if (Object.keys(native).length) {
    if ("servers" in mcp) throw new Error("OpenCode reserves mcp.servers for native entries");
    mcp.servers = native;
  }
  return { $schema: "https://opencode.ai/config.json", mcp };
}

export function render(servers: Record<string, Server>): string {
  return `${JSON.stringify(toOpenCode(servers), null, 2)}\n`;
}

if (isMain(import.meta.url)) {
  const declaration = readDeclaration();
  writeIfChanged(target, render(declaration.servers));
  for (const profile of profiles) writeIfChanged(hostTarget(profile), render(declaration.hosts[profile]));
}
