import * as XLSX from "xlsx";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const products = JSON.parse(readFileSync("data/products.json", "utf8"));
const book = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(
  book,
  XLSX.utils.json_to_sheet(
    products.map((p: { images: string[] }) => ({
      ...p,
      images: p.images.join("|"),
    }))
  ),
  "Products"
);
mkdirSync("catalogue", { recursive: true });
writeFileSync(
  "catalogue/products.example.xlsx",
  XLSX.write(book, { type: "buffer", bookType: "xlsx" })
);
console.log("Example workbook created.");
