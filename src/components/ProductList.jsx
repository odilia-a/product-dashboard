import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductForm from './ProductForm';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../lib/api';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchProducts(page, 10, search);
        setProducts(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [page, search]);

  async function handleAdd(product) {
    try {
      const created = await createProduct(product);
      setProducts(prev => [...prev, created]);
      setError('');
    } catch (e) {
      setError('Failed to add product: ' + e.message);
    }
  }

  async function handleEdit(prod) {
    try {
      const updated = await updateProduct(prod._id, prod);
      setProducts(prev => prev.map(x => x._id === prod.__id ? updated : x));
      setError('');
    } catch (e) {
      setError('Failed to update product: ' + e.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(x => x._id !== id));
      setError('');
    } catch (e) {
      setError('Failed to delete product: ' + e.message);
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <ProductForm onSubmit={handleAdd} />
      <div className="my-4">
        <Input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="text-destructive">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => (
          <ProductCard key={p._id} product={p} onEdit={handleEdit} onDelete={handleDelete} />
        ))}
      </div>
      <div className="flex justify-between mt-4">
        <Button variant="secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
          Previous
        </Button>
        <span>Page {page}</span>
        <Button variant="secondary" onClick={() => setPage(p => p + 1)}>
          Next
        </Button>
      </div>
    </section>
  );
}