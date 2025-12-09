import { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SearchSection from '@/components/SearchSection';
import LoadingGrid from '@/components/LoadingGrid';
import RepositoryGrid from '@/components/RepositoryGrid';
import AdContainer from '@/components/AdContainer';
import axios from 'axios';

// Lazy load components
const StatsCard = lazy(() => import('@/components/StatsCard'));
const TrendingSection = lazy(() => import('@/components/TrendingSection'));
const UserCard = lazy(() => import('@/components/UserCard'));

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

interface GitHubUser {
  id: number;
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  location: string;
  company: string;
  blog: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

const Index = () => {
  console.log('Index component rendering...');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'repos' | 'users'>('repos');
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [totalCount, setTotalCount] = useState(0);

  const searchRepositories = async (query: string) => {
    console.log('Searching repositories for:', query);
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    setUser(null);
    
    try {
      const response = await axios.get(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=12`
      );
      
      console.log('Repository search response:', response.data);
      setRepositories(response.data.items || []);
      setTotalCount(response.data.total_count || 0);
    } catch (err) {
      console.error('Repository search error:', err);
      setError('Failed to search repositories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const searchUser = async (username: string) => {
    console.log('Searching user:', username);
    if (!username.trim()) return;
    
    setLoading(true);
    setError('');
    setRepositories([]);
    setTotalCount(0);
    
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      console.log('User search response:', response.data);
      setUser(response.data);
    } catch (err) {
      console.error('User search error:', err);
      if (axios.isAxiosError(err) && err.response?.status === 404) {
        setError('User not found. Please check the username and try again.');
      } else {
        setError('Failed to fetch user information. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Handle search called, type:', searchType, 'term:', searchTerm);
    if (searchType === 'repos') {
      searchRepositories(searchTerm);
    } else {
      searchUser(searchTerm);
    }
  };

  useEffect(() => {
    console.log('Initial load effect running...');
    // Load trending repositories on initial load
    searchRepositories('stars:>1000');
  }, []);

  console.log('Current state:', { 
    repositories: repositories.length, 
    user: !!user, 
    loading, 
    error,
    totalCount 
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Mobile Ad */}
        <div className="block lg:hidden mb-6">
          <AdContainer size="mobile" />
        </div>

        {/* Search Section */}
        <SearchSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchType={searchType}
          setSearchType={setSearchType}
          onSearch={handleSearch}
          loading={loading}
        />

        {/* Stats Section */}
        {totalCount > 0 && searchType === 'repos' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <Suspense fallback={<Skeleton className="h-24 w-full" />}>
              <StatsCard totalCount={totalCount} />
            </Suspense>
          </motion.section>
        )}

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-center shadow-sm"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        {loading && <LoadingGrid />}

        {/* User Card */}
        <AnimatePresence>
          {user && !loading && (
            <>
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <Suspense fallback={<Skeleton className="h-64 w-full" />}>
                  <UserCard user={user} />
                </Suspense>
              </motion.section>
              {/* Mobile Ad after user card */}
              <div className="block lg:hidden mb-8">
                <AdContainer size="mobile" />
              </div>
            </>
          )}
        </AnimatePresence>

        {/* Desktop Layout with Sidebar Ad */}
        <div className="hidden lg:flex gap-8">
          <div className="flex-1">
            <RepositoryGrid
              repositories={repositories}
              loading={loading}
              searchType={searchType}
            />
          </div>
          <div className="flex-shrink-0">
            <div className="sticky top-8">
              <AdContainer size="sidebar" />
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="block lg:hidden">
          <RepositoryGrid
            repositories={repositories}
            loading={loading}
            searchType={searchType}
          />
        </div>

        {/* Banner Ad */}
        <div className="my-12">
          <AdContainer size="banner" />
        </div>

        {/* Trending Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8"
        >
          <Suspense fallback={<Skeleton className="h-32 w-full" />}>
            <TrendingSection />
          </Suspense>
        </motion.section>
      </main>
      
      {/* Footer Ad */}
      <div className="container mx-auto px-4 py-8">
        <AdContainer size="banner" />
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
