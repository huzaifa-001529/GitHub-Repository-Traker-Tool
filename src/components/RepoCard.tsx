
import { motion } from 'framer-motion';
import { Star, GitFork, Eye, Calendar, ExternalLink, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

interface RepoCardProps {
  repo: Repository;
  index: number;
}

const RepoCard = ({ repo, index }: RepoCardProps) => {
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getLanguageColor = (language: string) => {
    const colors: { [key: string]: string } = {
      JavaScript: 'bg-yellow-500',
      TypeScript: 'bg-blue-500',
      Python: 'bg-green-500',
      Java: 'bg-orange-500',
      'C++': 'bg-red-500',
      'C#': 'bg-purple-500',
      PHP: 'bg-indigo-500',
      Ruby: 'bg-red-600',
      Go: 'bg-cyan-500',
      Rust: 'bg-orange-600',
      Swift: 'bg-orange-400',
      Kotlin: 'bg-purple-600',
    };
    return colors[language] || 'bg-gray-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02, 
        transition: { duration: 0.2 } 
      }}
      className="h-full"
    >
      <Card className="h-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 group overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Avatar className="h-10 w-10 ring-2 ring-blue-100 dark:ring-blue-800">
                <AvatarImage src={repo.owner.avatar_url} alt={repo.owner.login} />
                <AvatarFallback className="bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300">
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <CardTitle className="text-gray-600 dark:text-gray-400 text-sm font-medium truncate">
                  {repo.owner.login}
                </CardTitle>
                <h3 className="text-gray-900 dark:text-white text-lg font-bold truncate">
                  {repo.name}
                </h3>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3 leading-relaxed">
            {repo.description || 'No description available'}
          </p>

          {/* Language */}
          {repo.language && (
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${getLanguageColor(repo.language)}`} />
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">{repo.language}</span>
            </div>
          )}

          {/* Topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {repo.topics.slice(0, 3).map((topic) => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors border-blue-200 dark:border-blue-700"
                >
                  {topic}
                </Badge>
              ))}
              {repo.topics.length > 3 && (
                <Badge
                  variant="secondary"
                  className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-600"
                >
                  +{repo.topics.length - 3}
                </Badge>
              )}
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200 dark:border-gray-700">
            <motion.div 
              className="flex items-center gap-2 text-gray-600"
              whileHover={{ scale: 1.05 }}
            >
              <div className="p-1 bg-yellow-100 rounded">
                <Star className="h-3 w-3 text-yellow-600" />
              </div>
              <span className="text-sm font-medium">{formatNumber(repo.stargazers_count)}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 text-gray-600"
              whileHover={{ scale: 1.05 }}
            >
              <div className="p-1 bg-green-100 rounded">
                <GitFork className="h-3 w-3 text-green-600" />
              </div>
              <span className="text-sm font-medium">{formatNumber(repo.forks_count)}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2 text-gray-600"
              whileHover={{ scale: 1.05 }}
            >
              <div className="p-1 bg-blue-100 rounded">
                <Eye className="h-3 w-3 text-blue-600" />
              </div>
              <span className="text-sm font-medium">{formatNumber(repo.watchers_count)}</span>
            </motion.div>
          </div>

          {/* Updated Date */}
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-xs">
            <Calendar className="h-3 w-3" />
            <span>Updated {formatDate(repo.updated_at)}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default RepoCard;
