import { Cloud } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface HourlyForecastProps {
  data?: any[]
  loading?: boolean
}

export default function HourlyForecast({ data, loading }: HourlyForecastProps) {
  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="hourly-forecast-title" className="text-2xl font-bold text-gray-800">
            Hourly Forecast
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
          <CardTitle id="hourly-forecast-title" className="text-2xl font-bold text-gray-800">
            Hourly Forecast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <p>No hourly forecast data available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
      <CardHeader>
        <CardTitle id="hourly-forecast-title" className="text-2xl font-bold text-gray-800">
          Hourly Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="flex gap-4 pb-2" style={{ minWidth: "max-content" }}>
            {data.map((hour, index) => (
              <div
                key={index}
                className="flex flex-col items-center min-w-[80px] p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                tabIndex={0}
                role="button"
                aria-label={`${hour.time}: ${hour.temp} degrees, ${hour.weather.description}. ${hour.pop}% chance of rain`}
              >
                <div className="text-sm font-medium text-gray-600 mb-2">{hour.time}</div>
                <Cloud className="h-8 w-8 text-blue-600 mb-2" aria-hidden="true" />
                <div className="text-lg font-bold text-gray-800">{hour.temp}°</div>
                <div className="text-xs text-gray-500 text-center mt-1 capitalize">{hour.weather.main}</div>
                {hour.pop > 0 && <div className="text-xs text-blue-600 mt-1">{hour.pop}%</div>}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
