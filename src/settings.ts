import type { SettingSchemaDesc } from "@logseq/libs/dist/LSPlugin";

export type WritingMode = "horizontal" | "vertical";

export interface AfmSettings {
  writingMode: WritingMode;
  gaijiFallback: "image" | "description" | "codepoint";
}

export const defaultSettings: AfmSettings = {
  writingMode: "horizontal",
  gaijiFallback: "description",
};

export const settingsSchema: SettingSchemaDesc[] = [
  {
    key: "writingMode",
    type: "enum",
    title: "Writing mode",
    description: "Default writing mode for rendered afm content.",
    enumChoices: ["horizontal", "vertical"],
    default: defaultSettings.writingMode,
  },
  {
    key: "gaijiFallback",
    type: "enum",
    title: "Gaiji fallback",
    description: "How to render JIS X 0213 / 第3水準 codepoints unsupported by the rendering font.",
    enumChoices: ["image", "description", "codepoint"],
    default: defaultSettings.gaijiFallback,
  },
];
