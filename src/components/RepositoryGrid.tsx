
import { Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import RepoCard from './RepoCard';

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string;
  created_at: string;
  updated_at: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  topics: string[];
}

interface RepositoryGridProps {
  repositories: Repository[];
  loading: boolean;
  searchType: 'repos' | 'users';
}

const RepositoryGrid = ({ repositories, loading, searchType }: RepositoryGridProps) => {
  return (
    <AnimatePresence>
      {repositories.length > 0 && !loading && searchType === 'repos' && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repositories.map((repo, index) => (
              <Suspense key={repo.id} fallback={<Skeleton className="h-64 w-full" />}>
                <RepoCard repo={repo} index={index} />
              </Suspense>
            ))}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default RepositoryGrid;
