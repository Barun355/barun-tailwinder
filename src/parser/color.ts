import { getColorPallets, getColorValue } from "../state/color-pallets";
import type { Colors } from "../state/color-pallets";

const colorPallets = getColorPallets();
const COLOR_NAMES: Colors[] = Object.keys(colorPallets) as any;

const COLOR_REGEX = new RegExp(
  `^(?<prefix>bg-|text-)(?<color>${COLOR_NAMES.join("|")})(-(?<shade>50|100|200|300|400|500|600|700|800|900))?$`,
);

const BG_COLOR_REGEX = new RegExp(
  `^(?<prefix>bg-)(?<color>${COLOR_NAMES.join("|")})(-(?<shade>50|100|200|300|400|500|600|700|800|900))?$`,
);
const TEXT_COLOR_REGEX = new RegExp(
  `^(?<prefix>text-)(?<color>${COLOR_NAMES.join("|")})(-(?<shade>50|100|200|300|400|500|600|700|800|900))?$`,
);

function parseColorClass(className: string) {
  const rules: Record<string, string> = {};

  let match = className.match(BG_COLOR_REGEX);
  if (match && match.groups) {
    rules["background-color"] = getColorValue(
      match.groups.color as Colors,
      match.groups.shade || "",
    );
  }
  match = className.match(TEXT_COLOR_REGEX);
  if (match && match.groups) {
    rules["color"] = getColorValue(
      match.groups.color as Colors,
      match.groups.shade || "",
    );
  }

  return rules;
}

export {
    BG_COLOR_REGEX,
    TEXT_COLOR_REGEX,
    COLOR_REGEX
}

export default parseColorClass;