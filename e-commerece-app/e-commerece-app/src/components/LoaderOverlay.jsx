const LoaderOverlay = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-50 backdrop-blur-sm">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" role="presentation"></div>
        </div>
    );
};

export default LoaderOverlay;
