import Skeleton from '../../components/common/states/Skeleton';

/** Loading placeholder mirroring the detail page layout. */
export default function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading component">
      <Skeleton className="h-4 w-64" />
      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:justify-between">
        <div className="max-w-2xl flex-1 space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-11 w-36 rounded-xl" />
          <Skeleton className="h-11 w-44 rounded-xl" />
        </div>
      </div>
      <Skeleton className="mt-10 h-10 w-96 max-w-full" />
      <Skeleton className="mt-6 aspect-[16/9] w-full rounded-2xl" />
    </div>
  );
}
