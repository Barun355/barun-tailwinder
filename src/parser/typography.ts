const FONT_SIZES: Record<string, string> = {
  "xs": "0.75rem",
  "sm": "0.875rem",
  "base": "1rem",
  "lg": "1.125rem",
  "xl": "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  "7xl": "4.5rem",
  "8xl": "6rem",
  "9xl": "8rem"
};

const FONT_WEIGHTS: Record<string, string> = {
  "thin": "100",
  "extralight": "200",
  "light": "300",
  "normal": "400",
  "medium": "500",
  "semibold": "600",
  "bold": "700",
  "extrabold": "800",
  "black": "900"
};

const TEXT_SIZE_REGEX = new RegExp(
  `^text-(?<size>${Object.keys(FONT_SIZES).join("|")})$`
);
const FONT_WEIGHT_REGEX = new RegExp(
  `^font-(?<weight>${Object.keys(FONT_WEIGHTS).join("|")})$`
);

function parseTypographyClass(className: string) {
  const rules: Record<string, string> = {};

  let match = className.match(TEXT_SIZE_REGEX);
  if (match && match.groups) {
    rules["font-size"] = FONT_SIZES[match.groups.size];
  }

  match = className.match(FONT_WEIGHT_REGEX);
  if (match && match.groups) {
    rules["font-weight"] = FONT_WEIGHTS[match.groups.weight];
  }

  return rules;
}

export { TEXT_SIZE_REGEX, FONT_WEIGHT_REGEX, FONT_SIZES, FONT_WEIGHTS };
export default parseTypographyClass;