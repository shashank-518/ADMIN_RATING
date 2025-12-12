import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Star } from "lucide-react";
import SidebarUser from "../../Components/SidebarUser";
import { Link } from "react-router-dom"; // Use Link for routing

export default function StoreList() {
  const [stores, setStores] = useState([]);

 

  const fetchStores = async () => {
    try {
      
      const res = await api.post("users/getAllStores");
      
      
      setStores(res.data.stores || []); 
      
      
    } catch {
      alert("Failed to load stores");
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  return (
    <>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
        <SidebarUser />

        <div className="flex-1 p-4 md:p-8 lg:p-12">
          <h1 className="text-4xl font-extrabold mb-8 text-gray-900 dark:text-gray-100">
            Find & Rate Stores
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {stores.map((store) => {
              
              const hasRated = store.user_rating && store.user_rating > 0;
              const linkTo = `/user/rate/edit/${store.id}`;
              
              return (
                <div
                  key={store.id}
                  className="p-6 bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition duration-300 rounded-xl border border-gray-100 dark:border-gray-700 flex flex-col"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {store.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {store.address}
                  </p>

                  
                  <div className="flex items-center gap-2 mt-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                    <Star size={20} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-lg font-extrabold text-gray-900 dark:text-white">
                      {Number(store.average_rating || 0).toFixed(1)}
                    </span>
                    <span className="text-sm text-gray-500">Average Rating</span>
                  </div>

                  
                  {hasRated && (
                    <div className="flex items-center gap-2 mt-3 text-green-600 dark:text-green-400">
                      <Star size={18} fill="currentColor" />
                      <span className="font-semibold">
                        Your Rating: {store.user_rating} / 5
                      </span>
                    </div>
                  )}

                  
                  <div className="mt-4 flex gap-3">
                    
                    
                    <Link
                      to={linkTo}
                      className={`
                        flex-1 text-center py-2 px-4 rounded-lg font-semibold transition duration-150 shadow-md
                        ${hasRated 
                            ? "bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
                            : "bg-blue-600 hover:bg-blue-700 text-white" // Primary CTA if no rating
                        }
                      `}
                    >
                      {hasRated ? 'Change Rating' : 'Rate Store'}
                    </Link>

                    ]
                    <Link
                      to={linkTo}
                      className={`
                        flex-1 text-center py-2 px-4 rounded-lg font-semibold transition duration-150 shadow-md
                        ${hasRated 
                            ? "bg-green-600 hover:bg-green-700 text-white" 
                            : "bg-gray-300 text-gray-600 cursor-not-allowed pointer-events-none" // Disabled state
                        }
                      `}
                      
                    >
                      Update Rating
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}