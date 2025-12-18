import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export default function ProductForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    body: '',
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.body) return;
    onSubmit(form);
    setForm({ title: '', body: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-4">
      <Input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
      />
      <Textarea
        name="body"
        value={form.body}
        onChange={handleChange}
        placeholder="Description"
      />
      <Button type="submit">Add Product</Button>
    </form>
  );
}