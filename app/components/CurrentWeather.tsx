import { Cloud, Droplets, Wind, Eye, Gauge, Sun, Sunset } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CurrentWeatherProps {
  data?: any
  loading?: boolean
}

export default function CurrentWeather({ data, loading }: CurrentWeatherProps) {
  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="current-weather-title" className="text-2xl font-bold text-gray-800">
            Current Weather
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="current-weather-title" className="text-2xl font-bold text-gray-800">
            Current Weather
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <p>Unable to load weather data</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
      <CardHeader>
        <CardTitle id="current-weather-title" className="text-2xl font-bold text-gray-800">
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Weather Display */}
          <div className="flex items-center justify-center lg:justify-start">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <Cloud className="h-20 w-20 text-gray-600" aria-hidden="true" />
                <div>
                  <div className="text-5xl font-bold text-gray-800">{data.temp}°F</div>
                  <div className="text-xl text-gray-600 capitalize">{data.weather.description}</div>
                </div>
              </div>
              <div className="text-gray-600">Feels like {data.feels_like}°F</div>
            </div>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <span className="font-medium text-gray-700">Humidity</span>
              </div>
              <div className="text-2xl font-bold text-gray-800">{data.humidity}%</div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Wind className="h-5 w-5 text-green-600" aria-hidden="true" />
                <span className="font-medium text-gray-700">Wind</span>
              </div>
              <div className="text-2xl font-bold text-gray-800">{data.wind_speed} mph</div>
              <div className="text-sm text-gray-600">{data.wind_direction}</div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="h-5 w-5 text-purple-600" aria-hidden="true" />
                <span className="font-medium text-gray-700">Visibility</span>
              </div>
              <div className="text-2xl font-bold text-gray-800">{data.visibility} mi</div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="h-5 w-5 text-orange-600" aria-hidden="true" />
                <span className="font-medium text-gray-700">Pressure</span>
              </div>
              <div className="text-2xl font-bold text-gray-800">{data.pressure}</div>
              <div className="text-sm text-gray-600">in Hg</div>
            </div>
          </div>
        </div>

        {/* Sun Times */}
        {data.sunrise && data.sunset && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Sun className="h-5 w-5 text-yellow-500" aria-hidden="true" />
                <div>
                  <div className="text-sm text-gray-600">Sunrise</div>
                  <div className="font-medium text-gray-800">{formatTime(data.sunrise)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sunset className="h-5 w-5 text-orange-500" aria-hidden="true" />
                <div>
                  <div className="text-sm text-gray-600">Sunset</div>
                  <div className="font-medium text-gray-800">{formatTime(data.sunset)}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
