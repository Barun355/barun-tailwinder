const BORDER_RADIUS_SIZES: Record<string, string> = {
  "none": "0",
  "sm": "0.125rem",
  "base": "0.25rem",
  "md": "0.375rem",
  "lg": "0.5rem",
  "xl": "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  "full": "9999px"
};

const BORDER_RADIUS_REGEX = new RegExp(
  `^rounded(?<side>-t|-b|-l|-r)?(-(?<size>${Object.keys(BORDER_RADIUS_SIZES).join("|")}))?$`
);

function parseBorderRadiusClass(className: string) {
  const rules: Record<string, string> = {};
  const match = className.match(BORDER_RADIUS_REGEX);

  if (!match || !match.groups) return rules;

  const size = match.groups.size || "base";
  const side = match.groups.side;
  const value = BORDER_RADIUS_SIZES[size];

  if (side === "-t") {
    rules["border-top-left-radius"] = value;
    rules["border-top-right-radius"] = value;
  } else if (side === "-b") {
    rules["border-bottom-left-radius"] = value;
    rules["border-bottom-right-radius"] = value;
  } else if (side === "-l") {
    rules["border-top-left-radius"] = value;
    rules["border-bottom-left-radius"] = value;
  } else if (side === "-r") {
    rules["border-top-right-radius"] = value;
    rules["border-bottom-right-radius"] = value;
  } else {
    rules["border-radius"] = value;
  }

  return rules;
}

export { BORDER_RADIUS_REGEX, BORDER_RADIUS_SIZES };
export default parseBorderRadiusClass;