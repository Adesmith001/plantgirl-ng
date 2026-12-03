import * as XLSX from "xlsx";
import { existsSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { resolve, relative, isAbsolute, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const schema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: z.string().min(1),
    brand: z.string().min(1),
    category: z.string().min(1),
    description: z.string().min(1),
    price: z.number().finite().nonnegative().nullable(),
    size: z.string().min(1),
    images: z.array(z.string().startsWith("/products/")).min(1),
    warnings: z.string(),
    featured: z.boolean(),
    published: z.boolean(),
    classification: z.enum(["retail", "medicine", "healthcare"]),
    whatsappEligible: z.boolean(),
  })
  .refine((x) => x.classification === "retail" || !x.whatsappEligible, {
    message: "Restricted classifications cannot be WhatsApp eligible.",
  });
export function validateRows(rows: Record<string, unknown>[]) {
  const ids = new Set(),
    slugs = new Set(),
    errors: string[] = [],
    output = [];
  for (const [i, row] of rows.entries()) {
    const normalized = {
      ...row,
      price: row.price === "" || row.price == null ? null : row.price,
      images:
        typeof row.images === "string"
          ? row.images.split("|").map((s) => s.trim())
          : row.images,
    };
    const result = schema.safeParse(normalized);
    if (!result.success) {
      errors.push(
        "Row " +
          (i + 2) +
          ": " +
          result.error.issues
            .map((x) => x.path.join(".") + " " + x.message)
            .join("; ")
      );
      continue;
    }
    const p = result.data;
    if (ids.has(p.id) || slugs.has(p.slug))
      errors.push("Row " + (i + 2) + ": duplicate ID or slug.");
    ids.add(p.id);
    slugs.add(p.slug);
    for (const image of p.images) {
      const target = resolve(project, "public", "." + image),
        rel = relative(resolve(project, "public/products"), target);
      if (rel.startsWith("..") || isAbsolute(rel) || !existsSync(target))
        errors.push("Row " + (i + 2) + ": missing or invalid image " + image);
    }
    if (p.published && p.price === null)
      errors.push("Row " + (i + 2) + ": published products require a price.");
    if (p.published) output.push(p);
  }
  if (errors.length) throw Error(errors.join("\n"));
  return output;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    if (!process.argv[2])
      throw Error("Usage: npm run import:products -- catalogue/products.xlsx");
    const book = XLSX.read(readFileSync(resolve(process.argv[2])), {
      type: "buffer",
    });
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
      book.Sheets[book.SheetNames[0]],
      { defval: "" }
    );
    if (!rows.length) throw Error("Workbook contains no products.");
    const output = validateRows(rows);
    const destination = resolve(project, "data/products.json");
    writeFileSync(destination + ".tmp", JSON.stringify(output, null, 2) + "\n");
    renameSync(destination + ".tmp", destination);
    console.log("Imported " + output.length + " published products.");
  } catch (e) {
    console.error(e instanceof Error ? e.message : String(e));
    process.exitCode = 1;
  }
}
