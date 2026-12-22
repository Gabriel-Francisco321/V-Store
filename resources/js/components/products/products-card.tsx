
import { Link } from '@inertiajs/react';
import { Heart } from 'lucide-react';

interface ProductCardProps {
    name: string;
    price: string;
    image: string;
    slug: string;
}

export default function ProductCard({
    name,
    price,
    image,
    slug,
}: ProductCardProps) {
    return (
        <article className="group">

            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-neutral-100">

                <Link href={`/products/${slug}`}>
                    <img
                        src={image}
                        alt={name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </Link>

                <button
                    type="button"
                    aria-label="Adicionar aos favoritos"
                    className="absolute left-3 top-3 rounded-full bg-white p-2 hover:bg-neutral-100"
                >
                    <Heart size={15} strokeWidth={1.5} />
                </button>

            </div>

            <div className="mt-3">
                <Link href={`/products/${slug}`}>
                    <h3 className="text-xs font-medium hover:underline">
                        {name}
                    </h3>
                </Link>

                <p className="mt-1 text-xs text-neutral-500">
                    {price}
                </p>
            </div>

        </article>
    );
}
