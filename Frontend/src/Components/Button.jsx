export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-xl font-semibold transition-all 
        bg-blue-600 text-white hover:bg-blue-700 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        dark:bg-blue-500 dark:hover:bg-blue-600
        ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
