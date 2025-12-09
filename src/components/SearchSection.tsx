
import { motion } from 'framer-motion';
import { Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchSectionProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  searchType: 'repos' | 'users';
  setSearchType: (type: 'repos' | 'users') => void;
  onSearch: (e: React.FormEvent) => void;
  loading: boolean;
}

const SearchSection = ({ 
  searchTerm, 
  setSearchTerm, 
  searchType, 
  setSearchType, 
  onSearch, 
  loading 
}: SearchSectionProps) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mb-12"
    >
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-cyan-700 dark:from-white dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
          Explore GitHub
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
          Search for repositories, discover trending projects, and connect with developers
        </p>
      </div>
      
      <div className="max-w-lg mx-auto space-y-6">
        {/* Search Type Selector */}
        <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
          <button
            type="button"
            onClick={() => setSearchType('repos')}
            className={`flex-1 py-3 px-6 rounded-lg transition-all font-medium ${
              searchType === 'repos'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700'
            }`}
          >
            <Search className="inline h-4 w-4 mr-2" />
            Repositories
          </button>
          <button
            type="button"
            onClick={() => setSearchType('users')}
            className={`flex-1 py-3 px-6 rounded-lg transition-all font-medium ${
              searchType === 'users'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700'
            }`}
          >
            <User className="inline h-4 w-4 mr-2" />
            Users
          </button>
        </div>

        <form onSubmit={onSearch}>
          <div className="relative">
            {searchType === 'repos' ? (
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
            ) : (
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-5 w-5" />
            )}
            <Input
              type="text"
              placeholder={searchType === 'repos' ? 'Search repositories...' : 'Enter username...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-32 py-4 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 rounded-xl shadow-sm text-lg"
            />
            <Button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-6 py-2 rounded-lg shadow-md"
            >
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default SearchSection;
