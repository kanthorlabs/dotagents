import { csvCodec } from "../export/csv.mjs";
import { jsonCodec } from "./json.mjs";

export class CodecError extends Error {
  constructor(message) {
    super(message);
    this.name = "CodecError";
  }
}

const codecs = new Map([jsonCodec, csvCodec].map((codec) => [codec.name, codec]));

export function getCodec(format) {
  const codec = codecs.get(format);
  if (!codec) throw new CodecError(`unknown format: ${format}`);
  return codec;
}

export function listFormats() {
  return [...codecs.values()].map((codec) => ({
    name: codec.name,
    mediaType: codec.mediaType,
    canDecode: typeof codec.decode === "function"
  }));
}

export function encode(format, prices) {
  return getCodec(format).encode(prices);
}

export function decode(format, text) {
  const codec = getCodec(format);
  if (typeof codec.decode !== "function") throw new CodecError(`format ${format} is export-only`);
  return codec.decode(text);
}
