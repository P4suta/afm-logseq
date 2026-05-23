import "@logseq/libs";

import { defaultSettings, settingsSchema } from "./settings";

const SLOT_KEY = "afm";

function main() {
  logseq.useSettingsSchema(settingsSchema);
  Object.assign(logseq.settings ?? {}, {
    ...defaultSettings,
    ...(logseq.settings ?? {}),
  });

  logseq.Editor.registerSlashCommand("afm", async () => {
    await logseq.Editor.insertAtEditingCursor(
      `{{renderer :${SLOT_KEY},horizontal}}\n`,
    );
  });

  logseq.App.onMacroRendererSlotted(async ({ slot, payload }) => {
    const [name, mode = "horizontal"] = payload.arguments ?? [];
    if (name !== `:${SLOT_KEY}`) return;

    const block = await logseq.Editor.getBlock(payload.uuid);
    const src = block?.content?.replace(/\{\{renderer :afm,[^}]*\}\}/g, "") ?? "";

    // TODO(afm-logseq#1): hand `src` to the bundled WASM parser and
    // splice the resulting HTML. ADR-0001 records the contract.
    const html = `<div class="afm afm--${mode}">${escapeHtml(src)}</div>`;

    logseq.provideUI({
      key:  `afm-${slot}`,
      slot,
      template: html,
      reset: true,
    });
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

logseq.ready(main).catch(console.error);
