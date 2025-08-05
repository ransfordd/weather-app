import { Cloud } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface WeeklyForecastProps {
  data?: any[]
  loading?: boolean
}

export default function WeeklyForecast({ data, loading }: WeeklyForecastProps) {
  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="weekly-forecast-title" className="text-2xl font-bold text-gray-800">
            7-Day Forecast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data || data.length === 0) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="weekly-forecast-title" className="text-2xl font-bold text-gray-800">
            7-Day Forecast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <p>No weekly forecast data available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
      <CardHeader>
        <CardTitle id="weekly-forecast-title" className="text-2xl font-bold text-gray-800">
          7-Day Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              tabIndex={0}
              role="button"
              aria-label={`${day.day}: High ${day.temp_max}, Low ${day.temp_min} degrees. ${day.weather.description}. ${day.pop}% chance of precipitation`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-20 text-left">
                  <div className="font-medium text-gray-800">{day.day}</div>
                </div>
                <Cloud className="h-6 w-6 text-blue-600 flex-shrink-0" aria-hidden="true" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-600 truncate capitalize">{day.weather.description}</div>
                  <div className="text-xs text-blue-600">{day.pop}% rain</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <div className="text-lg font-bold text-gray-800">{day.temp_max}°</div>
                <div className="text-lg text-gray-500">{day.temp_min}°</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
