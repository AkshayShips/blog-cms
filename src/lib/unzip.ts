// Reads the text files out of a .zip, using the browser's own decompressor.
export async function unzipText(buffer: ArrayBuffer): Promise<{ name: string; text: string }[]> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const utf8 = new TextDecoder();

  // The list of files sits at the end of the archive.
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("This is not a zip file.");

  const out: { name: string; text: string }[] = [];
  let at = view.getUint32(end + 16, true);
  for (let i = view.getUint16(end + 10, true); i > 0; i--) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const name = utf8.decode(bytes.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);

    if (!/\.(md|txt)$/i.test(name) || name.startsWith("__MACOSX")) continue;
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const data = bytes.slice(start, start + size);
    if (method === 0) out.push({ name, text: utf8.decode(data) });
    else if (method === 8) {
      const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      out.push({ name, text: await new Response(stream).text() });
    } else throw new Error(`${name} uses a zip format this page cannot read.`);
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}
