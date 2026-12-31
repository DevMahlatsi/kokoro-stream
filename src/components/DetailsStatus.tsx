import PageLayout from '../Layout/PageLayout';
import Message from './Message';

// Shown by the details pages until there is something to display
export default function DetailsStatus({ error }: { error: string | null }) {
  return (
    <PageLayout>
      {error ? (
        <Message title="That didn't load" text={error} />
      ) : (
        <div role="status" className="gutter min-h-[80svh] py-2">
          <div className="aspect-video max-h-[70svh] w-full rounded-md bg-coal motion-safe:animate-pulse" />
          <span className="sr-only">Loading</span>
        </div>
      )}
    </PageLayout>
  );
}
