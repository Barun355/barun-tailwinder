// Display Utilities
const DISPLAY_UTILITIES: Record<string, string> = {
  "flex": "flex",
  "grid": "grid",
  "block": "block",
  "inline-block": "inline-block",
  "inline": "inline",
  "hidden": "none"
};

// Flex Direction
const FLEX_DIRECTION: Record<string, string> = {
  "row": "row",
  "col": "column",
  "row-reverse": "row-reverse",
  "col-reverse": "column-reverse"
};

// Justify Content
const JUSTIFY_CONTENT: Record<string, string> = {
  "start": "flex-start",
  "end": "flex-end",
  "center": "center",
  "between": "space-between",
  "around": "space-around",
  "evenly": "space-evenly"
};

// Align Items
const ALIGN_ITEMS: Record<string, string> = {
  "start": "flex-start",
  "end": "flex-end",
  "center": "center",
  "stretch": "stretch",
  "baseline": "baseline"
};

// Gap Values (using the same valid spacing values)
const GAP_VALUES = "(0|2|4|6|8|1[02468]|2[02468]|3[02468]|40|44|48|52|56|60|64|68|72|76|80|84|88|92|96)";

// Shadow Utilities
const SHADOW_UTILITIES: Record<string, string> = {
  "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  "base": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  "none": "0 0 #0000"
};

// Opacity Values
const OPACITY_VALUES: Record<string, string> = {
  "0": "0",
  "5": "0.05",
  "10": "0.1",
  "20": "0.2",
  "25": "0.25",
  "30": "0.3",
  "40": "0.4",
  "50": "0.5",
  "60": "0.6",
  "70": "0.7",
  "75": "0.75",
  "80": "0.8",
  "90": "0.9",
  "95": "0.95",
  "100": "1"
};

// Transition Duration
const TRANSITION_DURATION: Record<string, string> = {
  "75": "75ms",
  "100": "100ms",
  "150": "150ms",
  "200": "200ms",
  "300": "300ms",
  "500": "500ms",
  "700": "700ms",
  "1000": "1000ms"
};

// Transition Timing Function
const TRANSITION_TIMING: Record<string, string> = {
  "linear": "linear",
  "in": "cubic-bezier(0.4, 0, 1, 1)",
  "out": "cubic-bezier(0, 0, 0.2, 1)",
  "in-out": "cubic-bezier(0.4, 0, 0.2, 1)"
};

// Scale Values
const SCALE_VALUES: Record<string, string> = {
  "0": "0",
  "50": "0.5",
  "75": "0.75",
  "90": "0.9",
  "95": "0.95",
  "100": "1",
  "105": "1.05",
  "110": "1.1",
  "125": "1.25",
  "150": "1.5"
};

// Overflow
const OVERFLOW_VALUES: Record<string, string> = {
  "auto": "auto",
  "hidden": "hidden",
  "visible": "visible",
  "scroll": "scroll"
};

// Position
const POSITION_VALUES: Record<string, string> = {
  "static": "static",
  "fixed": "fixed",
  "absolute": "absolute",
  "relative": "relative",
  "sticky": "sticky"
};

// Regex Patterns
const DISPLAY_REGEX = new RegExp(
  `^(${Object.keys(DISPLAY_UTILITIES).join("|")})$`
);

const FLEX_DIRECTION_REGEX = new RegExp(
  `^flex-(?<direction>${Object.keys(FLEX_DIRECTION).join("|")})$`
);

const JUSTIFY_CONTENT_REGEX = new RegExp(
  `^justify-(?<position>${Object.keys(JUSTIFY_CONTENT).join("|")})$`
);

const ALIGN_ITEMS_REGEX = new RegExp(
  `^items-(?<align>${Object.keys(ALIGN_ITEMS).join("|")})$`
);

const GAP_REGEX = new RegExp(
  `^gap(?<axis>x|y)?-(?<value>${GAP_VALUES})$`
);

const SHADOW_REGEX = new RegExp(
  `^shadow(-(?<size>${Object.keys(SHADOW_UTILITIES).join("|")}))?$`
);

const OPACITY_REGEX = new RegExp(
  `^opacity-(?<value>${Object.keys(OPACITY_VALUES).join("|")})$`
);

const TRANSITION_REGEX = new RegExp(
  `^transition(-(?<duration>${Object.keys(TRANSITION_DURATION).join("|")}))?$`
);

const TRANSITION_TIMING_REGEX = new RegExp(
  `^ease-(?<timing>${Object.keys(TRANSITION_TIMING).join("|")})$`
);

const SCALE_REGEX = new RegExp(
  `^scale-(?<value>${Object.keys(SCALE_VALUES).join("|")})$`
);

const OVERFLOW_REGEX = new RegExp(
  `^overflow-(?<direction>x|y)?-?(?<value>${Object.keys(OVERFLOW_VALUES).join("|")})$`
);

const POSITION_REGEX = new RegExp(
  `^(?<position>${Object.keys(POSITION_VALUES).join("|")})$`
);

// Parser Functions
function parseUtilityClass(className: string) {
  const rules: Record<string, string> = {};

  // Display
  if (DISPLAY_REGEX.test(className)) {
    rules["display"] = DISPLAY_UTILITIES[className];
    return rules;
  }

  // Flex Direction
  let match = className.match(FLEX_DIRECTION_REGEX);
  if (match && match.groups) {
    rules["flex-direction"] = FLEX_DIRECTION[match.groups.direction];
    return rules;
  }

  // Justify Content
  match = className.match(JUSTIFY_CONTENT_REGEX);
  if (match && match.groups) {
    rules["justify-content"] = JUSTIFY_CONTENT[match.groups.position];
    return rules;
  }

  // Align Items
  match = className.match(ALIGN_ITEMS_REGEX);
  if (match && match.groups) {
    rules["align-items"] = ALIGN_ITEMS[match.groups.align];
    return rules;
  }

  // Gap
  match = className.match(GAP_REGEX);
  if (match && match.groups) {
    const value = `${parseInt(match.groups.value) * 0.25}rem`;
    const axis = match.groups.axis;
    
    if (axis === "x") {
      rules["column-gap"] = value;
    } else if (axis === "y") {
      rules["row-gap"] = value;
    } else {
      rules["gap"] = value;
    }
    return rules;
  }

  // Shadow
  match = className.match(SHADOW_REGEX);
  if (match && match.groups) {
    const size = match.groups.size || "base";
    rules["box-shadow"] = SHADOW_UTILITIES[size];
    return rules;
  }

  // Opacity
  match = className.match(OPACITY_REGEX);
  if (match && match.groups) {
    rules["opacity"] = OPACITY_VALUES[match.groups.value];
    return rules;
  }

  // Transition
  match = className.match(TRANSITION_REGEX);
  if (match && match.groups) {
    const duration = match.groups.duration || "300";
    rules["transition-duration"] = TRANSITION_DURATION[duration];
    rules["transition-property"] = "all";
    return rules;
  }

  // Transition Timing
  match = className.match(TRANSITION_TIMING_REGEX);
  if (match && match.groups) {
    rules["transition-timing-function"] = TRANSITION_TIMING[match.groups.timing];
    return rules;
  }

  // Scale
  match = className.match(SCALE_REGEX);
  if (match && match.groups) {
    const value = SCALE_VALUES[match.groups.value];
    rules["transform"] = `scale(${value})`;
    return rules;
  }

  // Overflow
  match = className.match(OVERFLOW_REGEX);
  if (match && match.groups) {
    const value = match.groups.value || OVERFLOW_VALUES["auto"];
    const direction = match.groups.direction;
    
    if (direction === "x") {
      rules["overflow-x"] = value;
    } else if (direction === "y") {
      rules["overflow-y"] = value;
    } else {
      rules["overflow"] = value;
    }
    return rules;
  }

  // Position
  match = className.match(POSITION_REGEX);
  if (match && match.groups) {
    rules["position"] = POSITION_VALUES[match.groups.position];
    return rules;
  }

  return rules;
}

export {
  DISPLAY_REGEX,
  FLEX_DIRECTION_REGEX,
  JUSTIFY_CONTENT_REGEX,
  ALIGN_ITEMS_REGEX,
  GAP_REGEX,
  SHADOW_REGEX,
  OPACITY_REGEX,
  TRANSITION_REGEX,
  TRANSITION_TIMING_REGEX,
  SCALE_REGEX,
  OVERFLOW_REGEX,
  POSITION_REGEX,
  DISPLAY_UTILITIES,
  FLEX_DIRECTION,
  JUSTIFY_CONTENT,
  ALIGN_ITEMS,
  SHADOW_UTILITIES,
  OPACITY_VALUES,
  TRANSITION_DURATION,
  TRANSITION_TIMING,
  SCALE_VALUES,
  OVERFLOW_VALUES,
  POSITION_VALUES
};

export default parseUtilityClass;
