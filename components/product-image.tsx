import Image from "next/image";
import { Leaf } from "lucide-react";
import { Product } from "@/lib/catalogue";
export function ProductImage({
  product: p,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <span className="catalogue-photo">
      {p.images.length ? (
        <Image
          src={p.images[0]}
          alt={p.name}
          width={800}
          height={800}
          priority={priority}
          sizes="(max-width:760px) 50vw,25vw"
        />
      ) : (
        <span
          className="product-photo-placeholder"
          role="img"
          aria-label={"Photo coming soon for " + p.name}
        >
          <Leaf size={38} strokeWidth={1} />
          <span>Photo coming soon</span>
        </span>
      )}
    </span>
  );
}
