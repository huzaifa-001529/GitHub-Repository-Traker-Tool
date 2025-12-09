
import { motion } from 'framer-motion';
import { TrendingUp, Database, Users, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsCardProps {
  totalCount: number;
}

const StatsCard = ({ totalCount }: StatsCardProps) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const stats = [
    {
      icon: Database,
      label: 'Total Repositories',
      value: formatNumber(totalCount),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      label: 'Trending',
      value: '12',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      label: 'Contributors',
      value: '1.2K+',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Star,
      label: 'Total Stars',
      value: '50K+',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <motion.div
                className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${stat.color} mb-3 shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <stat.icon className="h-6 w-6 text-white" />
              </motion.div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCard;
