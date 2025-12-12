export default function AuthCard({ title, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 
        shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
        
        <h2 className="text-2xl font-bold text-center mb-6 
          text-gray-800 dark:text-gray-100">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}
