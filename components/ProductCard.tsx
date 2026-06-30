import Image from "next/image";
import Link from "next/link";

type Props = {
  id: number;
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ id, name, price, image }: Props) {
  return (
    <Link href={`/product/${id}`} className="group block">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="text-sm">{name}</h3>
        <p className="text-sm text-gray-500">{price}</p>
      </div>
    </Link>
  );
}
