function LoadingSpinner({ fullScreen = false }) {
  return (
    <div className={`grid place-items-center ${fullScreen ? 'min-h-screen' : 'py-16'}`} role="status" aria-label="Loading">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-saffron/30 border-t-saffron" />
    </div>
  );
}

export default LoadingSpinner;
