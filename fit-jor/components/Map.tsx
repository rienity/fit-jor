'use client'

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps'
import { useState } from 'react'
import restaurants from '@/data/restaurants.json'
import BottomSheet from './BottomSheet'

type Restaurant = typeof restaurants[0]

export default function MapComponent() {
  const [selected, setSelected] = useState<Restaurant | null>(null)

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <Map
        defaultCenter={{ lat: 22.3193, lng: 114.1694 }}
        defaultZoom={15}
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAP_ID!}
        style={{ width: '100%', height: '100vh' }}
        gestureHandling="greedy"
        disableDefaultUI={true}
      >
        {restaurants.map((r) => (
          <AdvancedMarker
            key={r.id}
            position={{ lat: r.lat, lng: r.lng }}
            onClick={() => setSelected(r)}
          >
            <div
              className={`
                px-3 py-1 rounded-full text-xs font-semibold shadow-md border cursor-pointer transition-all
                ${selected?.id === r.id
                  ? 'bg-black text-white border-black scale-105'
                  : 'bg-white text-black border-gray-100 hover:scale-105'
                }
              `}
            >
              {r.name}
            </div>
          </AdvancedMarker>
        ))}
      </Map>

      {selected && (
        <BottomSheet
          restaurant={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </APIProvider>
  )
}
