import parseColorClass, { COLOR_REGEX } from "./color";
import parseSpacingClass, { MARGIN_REGEX, PADDING_REGEX } from "./spacing";
import parseBorderRadiusClass, { BORDER_RADIUS_REGEX } from "./border-radius";
import parseTypographyClass, { TEXT_SIZE_REGEX, FONT_WEIGHT_REGEX } from "./typography";
import parseUtilityClass, {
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
  POSITION_REGEX
} from "./utilities";


export function parseClassNames(classNames: string[]): Record<string, string> {
  const cssRules: Record<string, string> = {};
  classNames.forEach((className) => {
    let rules;

    if (COLOR_REGEX.test(className)) {
      rules = parseColorClass(className);
    }

    if (PADDING_REGEX.test(className) || MARGIN_REGEX.test(className)) {
      rules = parseSpacingClass(className);
    }

    if (BORDER_RADIUS_REGEX.test(className)) {
      rules = parseBorderRadiusClass(className);
    }

    if (TEXT_SIZE_REGEX.test(className) || FONT_WEIGHT_REGEX.test(className)) {
      rules = parseTypographyClass(className);
    }

    if (
      DISPLAY_REGEX.test(className) ||
      FLEX_DIRECTION_REGEX.test(className) ||
      JUSTIFY_CONTENT_REGEX.test(className) ||
      ALIGN_ITEMS_REGEX.test(className) ||
      GAP_REGEX.test(className) ||
      SHADOW_REGEX.test(className) ||
      OPACITY_REGEX.test(className) ||
      TRANSITION_REGEX.test(className) ||
      TRANSITION_TIMING_REGEX.test(className) ||
      SCALE_REGEX.test(className) ||
      OVERFLOW_REGEX.test(className) ||
      POSITION_REGEX.test(className)
    ) {
      rules = parseUtilityClass(className);
    }

    Object.assign(cssRules, rules);
  });

  console.log("Final CSS Rules: ", cssRules);
  return cssRules;
}
