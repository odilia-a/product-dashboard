import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export default function ProductCard({ product, onEdit, onDelete }) {
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(product);

  const handleUpdate = (e) => {
    e.preventDefault();
    onEdit(draft);
    setEdit(false);
  };

  return (
    <Card>
      <CardContent className="pt-6">
        {!edit ? (
          <div className="flex justify-between">
            <div>
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <p className="text-muted-foreground text-sm">{product.body}</p>
              <p className="text-muted-foreground text-sm">ID: {product.id}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setEdit(true)}>Edit</Button>
              <Button variant="destructive" onClick={() => onDelete(product.id)}>Delete</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-4">
            <Input
              value={draft.title}
              onChange={e => setDraft({ ...draft, title: e.target.value })}
              placeholder="Title"
            />
            <Textarea
              value={draft.body}
              onChange={e => setDraft({ ...draft, body: e.target.value })}
              placeholder="Description"
            />
            <div className="flex gap-2">
              <Button type="submit">Save</Button>
              <Button variant="secondary" type="button" onClick={() => setEdit(false)}>Cancel</Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}