import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router-dom";

export default function Stores() {
  const [stores, setStores] = useState([]);

  const loadStores = async () => {
    try {
      const res = await api.get("/admin/stores");
      setStores(res.data.stores);
    } catch {
      alert("Failed to load stores");
    }
  };

  useEffect(() => {
    loadStores();
  }, []);

  return (
   <div className="flex min-h-screen bg-gray-50">
           

            
            <div className="flex-1 p-4 md:p-8 lg:p-12">
                
               
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-900">Store Directory</h1>
                    <Link
                        to="/admin/stores/create" // Assumed route for creating a store
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-150"
                    >
                        
                        Create New Store
                    </Link>
                </div>

                
                <div className="overflow-x-auto">
                    <table className="w-full min-w-max bg-white rounded-xl shadow-lg border-collapse">
                        
                        
                        <thead className="bg-gray-100 sticky top-0">
                            <tr className="text-sm font-semibold text-gray-600 uppercase border-b border-gray-200">
                                <th className="p-4 text-left">Store Name</th>
                                <th className="p-4 text-left">Email</th>
                                <th className="p-4 text-left">Address</th>
                                <th className="p-4 text-center">Rating</th>
                            </tr>
                        </thead>

                        
                        <tbody>
                            {stores.length > 0 ? (
                                stores.map((s, index) => {
                                    const rating = Number(s.average_rating || 0).toFixed(1);
                                    return (
                                        <tr 
                                            key={s.id} 
                                            className={`
                                                text-gray-700 transition duration-150 hover:bg-blue-50 
                                                ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                                            `}
                                        >
                                            <td className="p-4 font-medium flex items-center gap-2">
                                                {/* <StoreIcon size={16} className="text-gray-400" /> */}
                                                {s.name}
                                            </td>
                                            <td className="p-4 text-sm">{s.email}</td>
                                            <td className="p-4 text-sm text-gray-500">{s.address}</td>
                                            
                                            {/* Rating Cell */}
                                            <td className="p-4 text-center">
                                                <div className="flex items-center justify-center space-x-1">
                                                    <span className={`
                                                        font-bold 
                                                        ${rating >= 4 ? 'text-green-600' : 
                                                          rating >= 2 ? 'text-yellow-600' : 
                                                          'text-red-600'}
                                                    `}>
                                                        {rating}
                                                    </span>
                                                    
                                                </div>
                                            </td>
                                            
                                            
                                            
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500">
                                        No stores found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
  );
}
