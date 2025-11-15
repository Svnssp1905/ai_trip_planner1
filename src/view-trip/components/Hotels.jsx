import React from "react";
import HotelCardItem from "./HotelCardItem";

function Hotels({ trip }) {
  // ✅ Extract all hotels day-wise
  const hotelList = trip?.placetovisit
    ? Object.entries(trip.placetovisit).map(([dayName, data]) => ({
        day: dayName,
        ...data.Hotel,
      }))
    : [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 mt-8 text-blue-800">
        🏨 Hotel Recommendations
      </h1>

      {hotelList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hotelList.map((hotel, idx) => (
            <div key={idx}>
              <HotelCardItem hotel={hotel} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-5">
          No hotel recommendations found for this trip.
        </p>
      )}
    </div>
  );
}

export default Hotels;
