
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const LoadingGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {[...Array(6)].map((_, i) => (
        <Card key={i} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3 mb-3">
              <Skeleton className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 mb-2" />
                <Skeleton className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-16 w-full bg-gray-200 dark:bg-gray-700 mb-4 rounded" />
            <div className="flex gap-2 mb-4">
              <Skeleton className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
              <Skeleton className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200 dark:border-gray-700">
              <Skeleton className="h-8 w-full bg-gray-200 dark:bg-gray-700 rounded" />
              <Skeleton className="h-8 w-full bg-gray-200 dark:bg-gray-700 rounded" />
              <Skeleton className="h-8 w-full bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default LoadingGrid;
