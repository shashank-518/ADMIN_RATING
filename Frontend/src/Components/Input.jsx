export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <input
        {...props}
        className="w-full px-3 py-2 rounded-lg border 
        bg-gray-50 dark:bg-gray-800
        border-gray-300 dark:border-gray-700
        focus:ring-2 focus:ring-blue-500 outline-none
        text-gray-900 dark:text-gray-100"
      />
    </div>
  );
}
