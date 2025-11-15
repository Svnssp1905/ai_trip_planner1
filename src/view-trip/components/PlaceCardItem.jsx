import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';

function PlaceCardItem({ place }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    if (place?.imageurl) {
      // ✅ Use AI-provided image first
      setPhotoUrl(place.imageurl);
    } else {
      // 🧭 Fallback to Google Places API if no image provided
      fetchGoogleImage();
    }
  }, [place]);

  const fetchGoogleImage = async () => {
    try {
      const data = { textQuery: place?.name || place?.place };
      const resp = await GetPlaceDetails(data);

      const photos = resp?.data?.places?.[0]?.photos;
      if (photos && photos.length > 0) {
        const randomIndex = Math.min(3, photos.length - 1); // avoid out of range index
        const photoRef = photos[randomIndex]?.name;
        if (photoRef) {
          const url = PHOTO_REF_URL.replace('{NAME}', photoRef);
          setPhotoUrl(url);
          return;
        }
      }

      // 🪫 fallback if API fails or has no photo
      setPhotoUrl('/placeholder.jpg');
    } catch (err) {
      console.error('Image fetch failed:', err);
      setPhotoUrl('/placeholder.jpg');
    }
  };

  return (
    <Link
      to={
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(place?.name || place?.place)
      }
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="shadow-sm border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 hover:shadow-md cursor-pointer transition-all">
        <img
          src={photoUrl || '/placeholder.jpg'}
          alt={place?.name || 'Place image'}
          className="w-[130px] h-[130px] rounded-xl object-cover"
          onError={(e) => (e.currentTarget.src = '/placeholder.jpg')}
        />
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-lg">
              {place?.name || place?.place}
            </h2>
            <p className="text-sm text-gray-500 line-clamp-3">{place?.details}</p>
          </div>
          <h2 className="text-xs font-medium mt-2 mb-1">
            🏷️ Ticket: {place?.ticketprice || 'N/A'}
          </h2>
        </div>
      </div>
    </Link>
  );
}

export default PlaceCardItem;
