const Loader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-container border-t-transparent"></div>
        <p className="font-label-md text-label-md text-on-surface-variant">Loading...</p>
      </div>
    </div>
  );
};

export default Loader;
