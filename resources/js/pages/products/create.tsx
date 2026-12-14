import { useForm } from '@inertiajs/react';

export default function Create() {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        price: '',
        description: '',
        stock: '',
        is_active: true,
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        post('/products');
    }

    return (
        <div>
            <h1>Adicionar produto</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Nome</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                    />
                    {errors.name && <p>{errors.name}</p>}
                </div>

                <div>
                    <label>Preço</label>
                    <input
                        type="number"
                        step="0.01"
                        value={data.price}
                        onChange={e => setData('price', e.target.value)}
                    />
                    {errors.price && <p>{errors.price}</p>}
                </div>

                <div>
                    <label>Descrição</label>
                    <textarea
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                    />
                    {errors.description && <p>{errors.description}</p>}
                </div>

                <div>
                    <label>Stock</label>
                    <input
                        type="number"
                        value={data.stock}
                        onChange={e => setData('stock', e.target.value)}
                    />
                    {errors.stock && <p>{errors.stock}</p>}
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={e => setData('is_active', e.target.checked)}
                        />
                        Produto ativo
                    </label>
                    {errors.is_active && <p>{errors.is_active}</p>}
                </div>

                <button type="submit" disabled={processing}>
                    {processing ? 'A guardar...' : 'Guardar produto'}
                </button>

            </form>
        </div>
    );
}