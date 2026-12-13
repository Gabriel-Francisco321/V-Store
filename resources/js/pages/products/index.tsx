// Estrutura esperada para os dados a serem recebidos
interface Product {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    price: string;
    stock: number;
    image: string | null;
    is_active: boolean;
}

interface Props {
    // Dados recebidos
    products: Product[];
}
/* Nota: as chaves do array enviado pelo laravel são os nomes das propriedades recebidas pelo react */

export default function Index({ products }: Props) {
    return (
        <main>
            <h1>Produtos do V-Store</h1>

            {products.length === 0 ? (
                <p>Ainda não existem produtos cadastrados.</p>
            ) : (
                <ul>
                    {products.map((product) => (
                        <li key={product.id}>
                            <h2>{product.name}</h2>
                            <p>{product.description}</p>
                            <p>Preço: {product.price} Kz</p>
                            <p>Stock: {product.stock}</p>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}
