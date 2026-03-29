import { PDFParse } from "pdf-parse";

export async function parsePdfBuffer(buffer: Buffer): Promise<string> {
  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    const text = typeof result.text === "string" ? result.text : "";
    return text.replace(/\s+/g, " ").trim();
  } finally {
    await parser.destroy();
  }
}
