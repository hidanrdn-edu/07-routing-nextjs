import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import Notes from './Notes.client';
import { fetchNotes } from '@/lib/api';

interface FilteredNotesProps {
  params: Promise<{
    slug: string[];
  }>;
}

async function FilteredNotes({ params }: FilteredNotesProps) {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? null : slug[0];

  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ['notes', '', tag, 1],
    queryFn: () => fetchNotes({ search: '', tag, page: 1, perPage: 12 }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={tag} />
    </HydrationBoundary>
  );
}

export default FilteredNotes;
