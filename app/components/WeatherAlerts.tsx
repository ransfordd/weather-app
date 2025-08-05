import { AlertTriangle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface WeatherAlertsProps {
  data?: any[]
  loading?: boolean
}

export default function WeatherAlerts({ data, loading }: WeatherAlertsProps) {
  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle id="weather-alerts-title" className="text-2xl font-bold text-gray-800">
            Weather Alerts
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
          <CardTitle id="weather-alerts-title" className="text-2xl font-bold text-gray-800">
            Weather Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-400" aria-hidden="true" />
            <p>No active weather alerts for your area.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-xl">
      <CardHeader>
        <CardTitle id="weather-alerts-title" className="text-2xl font-bold text-gray-800">
          Weather Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((alert, index) => (
            <Alert
              key={index}
              className={`${
                alert.severity === "high"
                  ? "border-red-200 bg-red-50"
                  : alert.severity === "medium"
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-blue-200 bg-blue-50"
              }`}
              role="alert"
              aria-live="polite"
            >
              <AlertTriangle
                className={`h-4 w-4 ${
                  alert.severity === "high"
                    ? "text-red-600"
                    : alert.severity === "medium"
                      ? "text-yellow-600"
                      : "text-blue-600"
                }`}
                aria-hidden="true"
              />
              <AlertTitle
                className={`${
                  alert.severity === "high"
                    ? "text-red-800"
                    : alert.severity === "medium"
                      ? "text-yellow-800"
                      : "text-blue-800"
                }`}
              >
                {alert.title}
              </AlertTitle>
              <AlertDescription
                className={`${
                  alert.severity === "high"
                    ? "text-red-700"
                    : alert.severity === "medium"
                      ? "text-yellow-700"
                      : "text-blue-700"
                }`}
              >
                {alert.description}
              </AlertDescription>
            </Alert>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
