import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios.js";


const StarIcon = ({ fill = "none", className = "h-7 w-7" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill={fill} 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);


export default function UpdateRating() {
  const { id } = useParams(); 
  const [rating, setRating] = useState(0); 
  const [hoverRating, setHoverRating] = useState(0); 
  const [storeName, setStoreName] = useState("Loading Store...");
  const [loading, setLoading] = useState(true);

  

  const fetchOldRating = useCallback(async () => {
    setLoading(true);
    try {
      
      const ratingRes = await api.get(`users/rating/${id}`);
      
       
      const existingRating = ratingRes.data.rating; 

      console.log(existingRating);
      
      
      
      const storeRes = await api.get(`users/store/${id}`);

    //   console.log(storeRes.data);
      
      
      if (existingRating) {
        
        setRating(Number(existingRating));
      }
      
      setStoreName(storeRes.data.name || `Store ID: ${id}`);
      
    } catch (error) {
       
       setStoreName(`Store ID: ${id} (Failed to load details)`);
       console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOldRating();
  }, [fetchOldRating]);

  const update = async () => {
    if (rating === 0 || rating === "") {
        alert("Please select a star rating (1-5) before updating.");
        return;
    }

    try {
      
      await api.post("users/updateRating", {
        store_id: id,
        rating,
      });

      alert("Rating updated successfully!");
      window.location.href = "user/stores";
    } catch (err) {
      alert(err.response?.data?.error || "Update failed");
    }
  };

  return (
    
    <div className="flex min-h-screen justify-center items-center bg-gray-50 dark:bg-gray-900 p-4">
      
      
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl">
        
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white text-center">
          Update Your Rating
        </h1>
        
        <p className="text-xl font-semibold mb-8 text-center text-blue-600 dark:text-blue-400">
          {loading ? "Loading..." : storeName}
        </p>

        
        <div className="flex justify-center space-x-1 mb-8">
          {[...Array(5)].map((_, index) => {
            const ratingValue = index + 1;
            
            
            const isActive = ratingValue <= (hoverRating || rating);
            
            return (
              <button
                key={index}
                type="button"
                onClick={() => setRating(ratingValue)}
                onMouseEnter={() => setHoverRating(ratingValue)}
                onMouseLeave={() => setHoverRating(0)}
                className="transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-yellow-300 rounded-full"
                aria-label={`Rate ${ratingValue} stars`}
              >
                <StarIcon 
                  className="h-10 w-10 sm:h-12 sm:w-12"
                  stroke="rgb(251 191 36)"
                  style={{ 
                      fill: isActive ? "rgb(251 191 36)" : "rgb(209 213 219)",
                      transition: 'fill 0.2s' 
                  }}
                />
              </button>
            );
          })}
        </div>

        
        <p className="text-center text-lg font-medium mb-8 text-gray-700 dark:text-gray-300">
            Current Rating: <span className="font-bold text-2xl text-yellow-500">{rating || 'N/A'} / 5</span>
        </p>
        
        
        <button
          onClick={update}
          disabled={loading || rating === 0}
          className="mt-6 w-full text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg shadow-md transition duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Loading..." : "Update Rating"}
        </button>
        
      </div>
    </div>
  );
}