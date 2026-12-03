import Image from "next/image";
import { Product } from "@/lib/catalogue";
export function ProductImage({
  product: p,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const index = Number(p.id.slice(1)) - 1;
  const sample = p.brand === "Sample collection" && index >= 0 && index < 12;
  return (
    <span className={"catalogue-photo" + (sample ? " photo-sheet" : "")}>
      <Image
        src={sample ? "/images/plantgirl-botanical-products.webp" : p.images[0]}
        alt={p.name + (sample ? ", sample product photograph" : "")}
        width={sample ? 1600 : 600}
        height={sample ? 1200 : 700}
        priority={priority}
        sizes={
          sample
            ? "(max-width:760px) 200vw,100vw"
            : "(max-width:760px) 50vw,25vw"
        }
        style={
          sample
            ? {
                position: "absolute",
                width: "400%",
                height: "300%",
                maxWidth: "none",
                left: -(index % 4) * 100 + "%",
                top: -Math.floor(index / 4) * 100 + "%",
              }
            : undefined
        }
      />
    </span>
  );
}
