'use client'

import restaurants from '@/data/restaurants.json'

type Restaurant = typeof restaurants[0]

interface Props {
  restaurant: Restaurant
  onClose: () => void
}

export default function BottomSheet({ restaurant, onClose }: Props) {
  const meal = restaurant.meals[0]

  const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(restaurant.name + ' ' + restaurant.area)}`

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-10">
      {/* Handle */}
      <div className="w-8 h-1 bg-gray-200 rounded-full mx-auto mt-3" />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-1">
            <h2 className="font-bold text-base text-gray-900">{restaurant.name}</h2>
            <p className="text-xs text-gray-400 mt-0.5">{restaurant.cuisine} · {restaurant.area}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-gray-500 text-lg leading-none"
          >
            ✕
          </button>
        </div>

        {/* Meal highlight */}
        <div className="bg-green-50 rounded-xl p-3 mb-4">
          <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1">
            💚 推薦餐點
          </p>
          <p className="font-semibold text-sm text-gray-900">{meal.name}</p>

          {meal.price && (
            <p className="text-green-600 text-sm font-semibold mt-1">~${meal.price}</p>
          )}

          {/* Macros — only show if data exists */}
          {(meal.calories || meal.protein_g || meal.carbs_g || meal.fat_g) && (
            <div className="flex gap-2 mt-3">
              {meal.calories && (
                <div className="flex-1 bg-white rounded-lg py-2 text-center">
                  <p className="text-xs font-bold text-gray-900">{meal.calories}</p>
                  <p className="text-xs text-gray-400">kcal</p>
                </div>
              )}
              {meal.protein_g && (
                <div className="flex-1 bg-white rounded-lg py-2 text-center">
                  <p className="text-xs font-bold text-gray-900">{meal.protein_g}g</p>
                  <p className="text-xs text-gray-400">蛋白</p>
                </div>
              )}
              {meal.carbs_g && (
                <div className="flex-1 bg-white rounded-lg py-2 text-center">
                  <p className="text-xs font-bold text-gray-900">{meal.carbs_g}g</p>
                  <p className="text-xs text-gray-400">碳水</p>
                </div>
              )}
              {meal.fat_g && (
                <div className="flex-1 bg-white rounded-lg py-2 text-center">
                  <p className="text-xs font-bold text-gray-900">{meal.fat_g}g</p>
                  <p className="text-xs text-gray-400">脂肪</p>
                </div>
              )}
            </div>
          )}

          {meal.tip && (
            <p className="text-xs text-gray-500 mt-3 leading-relaxed">
              💡 {meal.tip}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-black text-white text-xs font-semibold py-3 rounded-xl text-center"
          >
            📍 Google Maps
          </a>
          {restaurant.ig_source && (
            <a
              href={restaurant.ig_source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gray-100 text-gray-900 text-xs font-semibold py-3 rounded-xl text-center border border-gray-200"
            >
              📷 IG 來源
            </a>
          )}
        </div>

        {/* Data disclaimer */}
        <p className="text-center text-xs text-gray-300 mt-3">
          營養數字為一般估算，非官方數據
        </p>
      </div>
    </div>
  )
}
