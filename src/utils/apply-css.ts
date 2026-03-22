

export function applyInlineCSS(node: HTMLElement, css: Record<string, string>) {
    Object.entries(css).forEach(([key, value]) => {
        node.style.setProperty(key, value);
    });
}