import React from "react";
import PlaceCardItem from "./PlaceCardItem";

function PlacesToVisit({ trip }) {
  // ✅ Get the full structured plan (Day 1, Day 2, etc.)
  const plan = trip?.placetovisit || {};

  // Convert object to sorted array of [dayName, data]
  const sortedDays = Object.entries(plan).sort(([a], [b]) => {
    const dayA = parseInt(a.replace("Day ", ""));
    const dayB = parseInt(b.replace("Day ", ""));
    return dayA - dayB;
  });

  return (
    <div>
      <h2 className="font-bold text-2xl mb-5 text-blue-800">
        Places to Visit
      </h2>

      {sortedDays.length > 0 ? (
        sortedDays.map(([dayName, data], index) => (
          <div key={index} className="mt-8">
            {/* Day Heading */}
            <h2 className="font-bold text-lg text-blue-700 mb-3">
              {dayName}
            </h2>

            {/* Itinerary List */}
            {Array.isArray(data?.Itinerary) && data.Itinerary.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.Itinerary.map((place, idx) => (
                  <div key={idx} className="my-2">
                    <h2 className="font-medium text-sm text-orange-600 mb-1">
                      {place.timeofday ? `${place.timeofday} - ` : ""}
                      {place.time}
                    </h2>
                    <PlaceCardItem place={place} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No places for this day.</p>
            )}
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center mt-5">
          No itinerary data found for this trip.
        </p>
      )}
    </div>
  );
}

export default PlacesToVisit;
