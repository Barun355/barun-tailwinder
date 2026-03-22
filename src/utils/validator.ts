export function validateClassNameInNode(node: Element): string[] {
    const classNames = node.className.split(" ").filter(cls => cls.startsWith("chai-") && cls.replace("chai-", "").trim() !== "").map(cls => cls.replace('chai-', '').trim());
    return classNames;
}

export function validateClassName(className: string): string[] {
    const classNames = className.split(" ").filter(cls => cls.startsWith("chai-") && cls.replace("chai-", "").trim() !== "").map(cls => cls.replace('chai-', '').trim());
    return classNames;
}