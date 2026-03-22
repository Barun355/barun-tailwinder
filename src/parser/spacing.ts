const BASE_SPACING = 0.25;

const VALID_SPACING_VALUES =
  "(0|2|4|6|8|1[02468]|2[02468]|3[02468]|40|44|48|52|56|60|64|68|72|76|80|84|88|92|96)";

const PADDING_REGEX = new RegExp(
  `^p(?<axis>x|y)?-(?<value>${VALID_SPACING_VALUES})$`
);
const MARGIN_REGEX = new RegExp(
  `^m(?<axis>x|y)?-(?<value>${VALID_SPACING_VALUES})$`
);

function parseSpacingClass(className: string) {
  const rules: Record<string, string> = {};
  let match = className.match(PADDING_REGEX);

  if (match && match.groups) {
    const value = `${parseInt(match.groups.value) * BASE_SPACING}rem`;
    const axis = match.groups.axis;

    if (axis === "x") {
      rules["padding-left"] = value;
      rules["padding-right"] = value;
    } else if (axis === "y") {
      rules["padding-top"] = value;
      rules["padding-bottom"] = value;
    } else {
      rules["padding"] = value;
    }
  }

  match = className.match(MARGIN_REGEX);
  if (match && match.groups) {
    const value = `${parseInt(match.groups.value) * BASE_SPACING}rem`;
    const axis = match.groups.axis;

    if (axis === "x") {
      rules["margin-left"] = value;
      rules["margin-right"] = value;
    } else if (axis === "y") {
      rules["margin-top"] = value;
      rules["margin-bottom"] = value;
    } else {
      rules["margin"] = value;
    }
  }

  return rules;
}


export {
    PADDING_REGEX,
    MARGIN_REGEX,
    VALID_SPACING_VALUES
}

export default parseSpacingClass;