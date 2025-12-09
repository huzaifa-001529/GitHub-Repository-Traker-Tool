
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Building, Calendar, Users, Star, GitFork, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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

interface UserCardProps {
  user: GitHubUser;
}

const UserCard = ({ user }: UserCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto"
    >
      <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
        <CardHeader className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20" />
          <div className="relative flex flex-col lg:flex-row items-center gap-8 p-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-40 h-40 rounded-2xl ring-4 ring-blue-200 shadow-xl"
              />
              <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-3 shadow-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
            </motion.div>
            
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
                {user.name || user.login}
              </h2>
              <p className="text-2xl text-blue-600 dark:text-blue-400 mb-4 font-medium">@{user.login}</p>
              {user.bio && (
                <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-3xl text-lg leading-relaxed">
                  {user.bio}
                </p>
              )}
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 text-base">
                {user.location && (
                  <div className="flex items-center gap-2">
                    <div className="p-1 bg-red-100 rounded">
                      <MapPin className="h-4 w-4 text-red-600" />
                    </div>
                    <span>{user.location}</span>
                  </div>
                )}
                {user.company && (
                  <div className="flex items-center gap-2">
                    <div className="p-1 bg-blue-100 rounded">
                      <Building className="h-4 w-4 text-blue-600" />
                    </div>
                    <span>{user.company}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-green-100 rounded">
                    <Calendar className="h-4 w-4 text-green-600" />
                  </div>
                  <span>Joined {formatDate(user.created_at)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <Button
                onClick={() => window.open(user.html_url, '_blank')}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-6 py-3 text-base"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Profile
              </Button>
              {user.blog && (
                <Button
                  variant="outline"
                  onClick={() => window.open(user.blog.startsWith('http') ? user.blog : `https://${user.blog}`, '_blank')}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-6 py-3 text-base"
                >
                  Website
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {formatNumber(user.public_repos)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Repositories</div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-100 dark:border-green-800"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {formatNumber(user.followers)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Followers</div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {formatNumber(user.following)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Following</div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-100 dark:border-yellow-800"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl">
                  <Star className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {formatNumber(user.public_gists)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Gists</div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default UserCard;
