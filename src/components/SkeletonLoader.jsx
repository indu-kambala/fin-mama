const SkeletonLoader = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-beige-200 dark:bg-brown-800 rounded-lg aspect-[3/4] mb-4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-beige-200 dark:bg-brown-800 rounded w-3/4"></div>
        <div className="h-4 bg-beige-200 dark:bg-brown-800 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default SkeletonLoader;

