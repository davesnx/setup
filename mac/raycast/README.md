# Raycast

[Installed extensions checklist](https://gist.github.com/davesnx/5fd30171e2cf47abc9c1cb85487e1641) for setting up another Mac.

The checklist does not include settings, hotkeys, or credentials. To migrate those, use Raycast's Export Settings & Data and Import Settings & Data commands, and transfer the export privately.

## Kill All Processes

With Node.js and npm installed, run from `mac/raycast/kill-all-processes`:

```sh
npm ci
npm run dev
```

Once the build finishes, **Kill All Processes** appears in Raycast. Stop the development watcher with Ctrl-C; the command remains installed. Repeat these steps to update it after changing the source.

## Open Brave Agent

In Raycast Settings → Script Commands → Script Folders, add this repository's `mac/raycast` directory. On older Raycast versions, use Settings → Extensions → + → Add Script Directory.

Search Raycast for **Open Brave Agent**. Aliases and hotkeys can be assigned in Raycast settings.

The command opens **Brave Agent**, a copy of Brave Browser at `~/Applications/Brave Agent.app` with its own Dock icon. Build it with `bash mac/brave-agent-app.sh` after installing Brave, and rerun it after each Brave update, because the copy does not update itself. The first launch asks for Keychain access to "Brave Safe Storage"; choose **Always Allow**.

## Google Chrome for nspawn

Once the Mac port is free, run this in **Terminal on the Mac**. Replace `PORT`
with the port from the [nspawn setup](../../agents/skills/tools/playwright-cli/references/session-management.md#google-chrome-from-nspawn).
Append only the requested URLs, each quoted separately.

```sh
profile=$(mktemp -d "${TMPDIR:-/tmp}/chrome-agent.XXXXXX") &&
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    --user-data-dir="$profile" \
    --remote-debugging-address=127.0.0.1 \
    --remote-debugging-port=PORT
```

If needed, sign in by hand in the new Chrome window. Tell the agent when you're ready.
