
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star, GitFork, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface TrendingRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  created_at: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}

const TrendingSection = () => {
  const [trendingRepos, setTrendingRepos] = useState<TrendingRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingRepos = async () => {
      try {
        const today = new Date();
        const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const dateString = lastWeek.toISOString().split('T')[0];
        
        const response = await fetch(
          `https://api.github.com/search/repositories?q=created:>${dateString}&sort=stars&order=desc&per_page=5`
        );
        
        if (response.ok) {
          const data = await response.json();
          setTrendingRepos(data.items || []);
        }
      } catch (error) {
        console.error('Failed to fetch trending repositories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingRepos();
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  if (loading) {
    return (
      <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
        <CardHeader>
          <Skeleton className="h-6 w-48 bg-gray-200 dark:bg-gray-700" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 mb-2" />
                  <Skeleton className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-white text-xl">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg"
            >
              <TrendingUp className="h-5 w-5 text-white" />
            </motion.div>
            Trending This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trendingRepos.map((repo, index) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-700 border border-gray-100 dark:border-gray-600 transition-all duration-300 cursor-pointer"
                onClick={() => window.open(repo.html_url, '_blank')}
              >
                <div className="flex-shrink-0">
                  <img
                    src={repo.owner.avatar_url}
                    alt={repo.owner.login}
                    className="h-12 w-12 rounded-xl ring-2 ring-blue-100 dark:ring-blue-800"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="text-gray-900 dark:text-white font-semibold truncate">
                      {repo.name}
                    </h4>
                    {repo.language && (
                      <Badge
                        variant="secondary"
                        className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700"
                      >
                        {repo.language}
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm truncate mb-3">
                    {repo.description || 'No description available'}
                  </p>
                  <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="p-1 bg-yellow-100 rounded">
                        <Star className="h-3 w-3 text-yellow-600" />
                      </div>
                      <span>{formatNumber(repo.stargazers_count)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="p-1 bg-green-100 rounded">
                        <GitFork className="h-3 w-3 text-green-600" />
                      </div>
                      <span>{formatNumber(repo.forks_count)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="p-1 bg-blue-100 rounded">
                        <Calendar className="h-3 w-3 text-blue-600" />
                      </div>
                      <span>
                        {new Date(repo.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="text-blue-500 dark:text-blue-400"
                >
                  <TrendingUp className="h-5 w-5" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TrendingSection;
