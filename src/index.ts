import domState from "./state/dom";
import { applyInlineCSS } from "./utils/apply-css";
import { parseClassNames } from "./parser/index";
import { validateClassNameInNode } from "./utils/validator";

export function initTailwinder({ root }: { root: HTMLElement | undefined }) {
    if (!(root instanceof HTMLElement)) {
        throw new Error("Root element is required and must be an HTMLElement.");
    }

    document.body.style.fontSize = '16px'; // Set a base font size for rem calculations
    domState.root = root;

    const elClassMap = new Map();
    const domElements = root.querySelectorAll("[class]")

    domElements.forEach(el => {
        const classNames = validateClassNameInNode(el);

        console.log('El-ClassNames: ', {el, classNames})
        const classParsed = parseClassNames(classNames);

        console.log('El-ClassParsed: ', {el, classParsed})
        elClassMap.set(el, classParsed);

        applyInlineCSS((el as any), classParsed)
    });
}

// (() => {
//     const root = document.getElementById("root");

//     if (!root) {
//         throw new Error("Root element with id 'root' not found.");
//     }
//     initTailwinder({ root });
// })()