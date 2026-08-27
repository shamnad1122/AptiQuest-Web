import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import ExampleList from '../components/ExampleList';
import { useExample, useExampleList } from '../hooks/useExample';

export default function ExamplePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listQuery = useExampleList();
  const detailQuery = useExample(selectedId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Example</CardTitle>
      </CardHeader>
      <CardContent>
        {listQuery.isLoading && <p>Loading…</p>}
        {listQuery.data && <ExampleList items={listQuery.data} onSelect={setSelectedId} />}
      </CardContent>

      <Dialog open={Boolean(selectedId)} onOpenChange={(open) => !open && setSelectedId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detailQuery.data?.title ?? 'Example'}</DialogTitle>
            <DialogDescription>{detailQuery.data?.description ?? 'Loading…'}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
