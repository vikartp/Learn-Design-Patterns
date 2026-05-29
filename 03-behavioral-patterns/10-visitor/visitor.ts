export {};

/**
 * ============================================================
 * 🎯 VISITOR PATTERN — Document Export System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/10-visitor/visitor.ts
 * ============================================================
 */

// Visitor interface
interface DocumentVisitor {
  visitHeading(heading: Heading): string;
  visitParagraph(paragraph: Paragraph): string;
  visitImage(image: ImageNode): string;
  visitCodeBlock(code: CodeBlock): string;
}

// Element interface
interface DocumentNode {
  accept(visitor: DocumentVisitor): string;
}

// Concrete elements
class Heading implements DocumentNode {
  constructor(public text: string, public level: number) {}
  accept(visitor: DocumentVisitor): string { return visitor.visitHeading(this); }
}

class Paragraph implements DocumentNode {
  constructor(public text: string) {}
  accept(visitor: DocumentVisitor): string { return visitor.visitParagraph(this); }
}

class ImageNode implements DocumentNode {
  constructor(public url: string, public alt: string) {}
  accept(visitor: DocumentVisitor): string { return visitor.visitImage(this); }
}

class CodeBlock implements DocumentNode {
  constructor(public code: string, public language: string) {}
  accept(visitor: DocumentVisitor): string { return visitor.visitCodeBlock(this); }
}

// Concrete Visitors — different export formats
class HTMLExporter implements DocumentVisitor {
  visitHeading(h: Heading): string { return `<h${h.level}>${h.text}</h${h.level}>`; }
  visitParagraph(p: Paragraph): string { return `<p>${p.text}</p>`; }
  visitImage(img: ImageNode): string { return `<img src="${img.url}" alt="${img.alt}" />`; }
  visitCodeBlock(code: CodeBlock): string { return `<pre><code class="${code.language}">${code.code}</code></pre>`; }
}

class MarkdownExporter implements DocumentVisitor {
  visitHeading(h: Heading): string { return `${"#".repeat(h.level)} ${h.text}`; }
  visitParagraph(p: Paragraph): string { return p.text; }
  visitImage(img: ImageNode): string { return `![${img.alt}](${img.url})`; }
  visitCodeBlock(code: CodeBlock): string { return "```" + code.language + "\n" + code.code + "\n```"; }
}

class PlainTextExporter implements DocumentVisitor {
  visitHeading(h: Heading): string { return `${"=".repeat(h.text.length)}\n${h.text}\n${"=".repeat(h.text.length)}`; }
  visitParagraph(p: Paragraph): string { return p.text; }
  visitImage(img: ImageNode): string { return `[Image: ${img.alt}]`; }
  visitCodeBlock(code: CodeBlock): string { return `--- ${code.language} ---\n${code.code}\n---`; }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 VISITOR PATTERN                      ║");
console.log("╚══════════════════════════════════════════════╝\n");

const document: DocumentNode[] = [
  new Heading("Design Patterns", 1),
  new Paragraph("Patterns are reusable solutions to common problems."),
  new CodeBlock('const x = 42;', "typescript"),
  new ImageNode("https://example.com/uml.png", "UML Diagram"),
];

const exporters = [
  { name: "HTML", visitor: new HTMLExporter() },
  { name: "Markdown", visitor: new MarkdownExporter() },
  { name: "Plain Text", visitor: new PlainTextExporter() },
];

for (const { name, visitor } of exporters) {
  console.log(`📄 ${name} Export:`);
  console.log("─────────────────────────────────────────────");
  for (const node of document) {
    console.log(`  ${node.accept(visitor)}`);
  }
  console.log();
}

console.log("💡 Adding new export format = just a new Visitor class.");
console.log("   No changes to Heading, Paragraph, Image, or Code!\n");
