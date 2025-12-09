interface AdContainerProps {
  size: 'banner' | 'sidebar' | 'mobile';
  className?: string;
}

const AdContainer = ({ size, className = '' }: AdContainerProps) => {
  const sizeClasses = {
    banner: 'h-24 w-full max-w-4xl mx-auto',
    sidebar: 'h-96 w-64',
    mobile: 'h-20 w-full'
  };

  return (
    <div className={`${sizeClasses[size]} bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center ${className}`}>
      <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">Advertisement</span>
    </div>
  );
};

export default AdContainer;