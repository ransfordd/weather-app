"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search, MapPin, Eye, EyeOff, CheckCircle, AlertTriangle, Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import CurrentWeather from "./CurrentWeather"
import HourlyForecast from "./HourlyForecast"
import WeeklyForecast from "./WeeklyForecast"
import WeatherAlerts from "./WeatherAlerts"

// Demo weather data for fallback
const demoWeatherData = {
  "New York": {
    current: {
      name: "New York",
      country: "US",
      temp: 72,
      feels_like: 75,
      humidity: 65,
      pressure: "30.12",
      visibility: 10,
      wind_speed: 8,
      wind_deg: 315,
      wind_direction: "NW",
      weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
      uv_index: 5,
      sunrise: 1640952000,
      sunset: 1640988000,
    },
    hourly: [
      {
        dt: 1640995200,
        temp: 72,
        weather: { main: "Clear", description: "sunny", icon: "01d" },
        time: "12 PM",
        pop: 0,
      },
      { dt: 1640998800, temp: 74, weather: { main: "Clear", description: "sunny", icon: "01d" }, time: "1 PM", pop: 0 },
      {
        dt: 1641002400,
        temp: 75,
        weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
        time: "2 PM",
        pop: 10,
      },
      {
        dt: 1641006000,
        temp: 73,
        weather: { main: "Clouds", description: "cloudy", icon: "03d" },
        time: "3 PM",
        pop: 15,
      },
      {
        dt: 1641009600,
        temp: 71,
        weather: { main: "Rain", description: "light rain", icon: "10d" },
        time: "4 PM",
        pop: 60,
      },
      { dt: 1641013200, temp: 69, weather: { main: "Rain", description: "rain", icon: "10d" }, time: "5 PM", pop: 80 },
      { dt: 1641016800, temp: 68, weather: { main: "Rain", description: "rain", icon: "10d" }, time: "6 PM", pop: 75 },
      {
        dt: 1641020400,
        temp: 67,
        weather: { main: "Clouds", description: "cloudy", icon: "04d" },
        time: "7 PM",
        pop: 30,
      },
    ],
    daily: [
      {
        dt: 1640995200,
        temp_max: 75,
        temp_min: 62,
        weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
        pop: 10,
        day: "Today",
      },
      {
        dt: 1641081600,
        temp_max: 73,
        temp_min: 59,
        weather: { main: "Rain", description: "light rain", icon: "10d" },
        pop: 60,
        day: "Tomorrow",
      },
      {
        dt: 1641168000,
        temp_max: 68,
        temp_min: 55,
        weather: { main: "Rain", description: "rain", icon: "10d" },
        pop: 80,
        day: "Wednesday",
      },
      {
        dt: 1641254400,
        temp_max: 71,
        temp_min: 58,
        weather: { main: "Drizzle", description: "drizzle", icon: "09d" },
        pop: 40,
        day: "Thursday",
      },
      {
        dt: 1641340800,
        temp_max: 76,
        temp_min: 63,
        weather: { main: "Clear", description: "sunny", icon: "01d" },
        pop: 0,
        day: "Friday",
      },
      {
        dt: 1641427200,
        temp_max: 78,
        temp_min: 65,
        weather: { main: "Clear", description: "sunny", icon: "01d" },
        pop: 5,
        day: "Saturday",
      },
      {
        dt: 1641513600,
        temp_max: 74,
        temp_min: 61,
        weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
        pop: 20,
        day: "Sunday",
      },
    ],
    alerts: [],
  },
  London: {
    current: {
      name: "London",
      country: "GB",
      temp: 45,
      feels_like: 42,
      humidity: 78,
      pressure: "29.85",
      visibility: 6,
      wind_speed: 12,
      wind_deg: 270,
      wind_direction: "W",
      weather: { main: "Rain", description: "light rain", icon: "10d" },
      uv_index: 2,
      sunrise: 1640940000,
      sunset: 1640970000,
    },
    hourly: [
      {
        dt: 1640995200,
        temp: 45,
        weather: { main: "Rain", description: "light rain", icon: "10d" },
        time: "12 PM",
        pop: 70,
      },
      { dt: 1640998800, temp: 44, weather: { main: "Rain", description: "rain", icon: "10d" }, time: "1 PM", pop: 80 },
      {
        dt: 1641002400,
        temp: 43,
        weather: { main: "Clouds", description: "overcast", icon: "04d" },
        time: "2 PM",
        pop: 40,
      },
      {
        dt: 1641006000,
        temp: 42,
        weather: { main: "Clouds", description: "cloudy", icon: "03d" },
        time: "3 PM",
        pop: 30,
      },
      {
        dt: 1641009600,
        temp: 41,
        weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
        time: "4 PM",
        pop: 20,
      },
      {
        dt: 1641013200,
        temp: 40,
        weather: { main: "Clear", description: "clear", icon: "01d" },
        time: "5 PM",
        pop: 10,
      },
      { dt: 1641016800, temp: 39, weather: { main: "Clear", description: "clear", icon: "01n" }, time: "6 PM", pop: 5 },
      { dt: 1641020400, temp: 38, weather: { main: "Clear", description: "clear", icon: "01n" }, time: "7 PM", pop: 0 },
    ],
    daily: [
      {
        dt: 1640995200,
        temp_max: 45,
        temp_min: 38,
        weather: { main: "Rain", description: "light rain", icon: "10d" },
        pop: 70,
        day: "Today",
      },
      {
        dt: 1641081600,
        temp_max: 47,
        temp_min: 40,
        weather: { main: "Clouds", description: "cloudy", icon: "04d" },
        pop: 30,
        day: "Tomorrow",
      },
      {
        dt: 1641168000,
        temp_max: 49,
        temp_min: 42,
        weather: { main: "Clear", description: "sunny", icon: "01d" },
        pop: 10,
        day: "Wednesday",
      },
      {
        dt: 1641254400,
        temp_max: 51,
        temp_min: 44,
        weather: { main: "Clear", description: "sunny", icon: "01d" },
        pop: 5,
        day: "Thursday",
      },
      {
        dt: 1641340800,
        temp_max: 48,
        temp_min: 41,
        weather: { main: "Clouds", description: "partly cloudy", icon: "02d" },
        pop: 20,
        day: "Friday",
      },
      {
        dt: 1641427200,
        temp_max: 46,
        temp_min: 39,
        weather: { main: "Rain", description: "rain", icon: "10d" },
        pop: 80,
        day: "Saturday",
      },
      {
        dt: 1641513600,
        temp_max: 44,
        temp_min: 37,
        weather: { main: "Rain", description: "heavy rain", icon: "10d" },
        pop: 90,
        day: "Sunday",
      },
    ],
    alerts: [
      {
        title: "Heavy Rain Warning",
        description: "Heavy rainfall expected over the weekend. Potential for flooding in low-lying areas.",
        severity: "medium",
      },
    ],
  },
}

export default function WeatherApp() {
  const [visiblePanels, setVisiblePanels] = useState({
    current: true,
    hourly: true,
    weekly: true,
    alerts: true,
  })
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [location, setLocation] = useState("New York, NY")
  const [searchQuery, setSearchQuery] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLiveData, setIsLiveData] = useState(false)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [currentDemoCity, setCurrentDemoCity] = useState("New York")

  useEffect(() => {
    fetchWeatherData("New York")
  }, [])

  const togglePanel = (panel: keyof typeof visiblePanels) => {
    setVisiblePanels((prev) => ({
      ...prev,
      [panel]: !prev[panel],
    }))
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setLoading(true)
      setError(null)
      await fetchWeatherData(searchQuery.trim())
      setSearchQuery("")
    }
  }

  const switchDemoCity = (city: string) => {
    setCurrentDemoCity(city)
    const cityData = demoWeatherData[city as keyof typeof demoWeatherData]
    if (cityData) {
      setWeatherData(cityData)
      setLocation(`${cityData.current.name}, ${cityData.current.country}`)
    }
  }

  const fetchWeatherData = async (city: string) => {
    try {
      setLoading(true)
      setError(null)

      console.log("Fetching weather data for:", city)
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)

      if (!response.ok) {
        const errorData = await response.json()
        console.error("API Error:", errorData)

        // Check if we should use demo mode
        if (errorData.useDemo) {
          setIsDemoMode(true)
          setIsLiveData(false)

          // Try to find matching demo city
          const demoCity =
            Object.keys(demoWeatherData).find(
              (demoKey) =>
                demoKey.toLowerCase().includes(city.toLowerCase()) ||
                city.toLowerCase().includes(demoKey.toLowerCase()),
            ) || "New York"

          switchDemoCity(demoCity)
          setError(`Weather API unavailable. Showing demo data for ${demoCity}.`)
          return
        }

        if (response.status === 404) {
          setError("City not found. Please try a different city name.")
        } else {
          setError(errorData.error || "Failed to fetch weather data. Please try again.")
        }
        setIsLiveData(false)
        return
      }

      const data = await response.json()
      console.log("Weather data received:", data)
      setWeatherData(data)
      setLocation(`${data.current.name}, ${data.current.country}`)
      setError(null)
      setIsLiveData(true)
      setIsDemoMode(false)
    } catch (error) {
      console.error("Error fetching weather data:", error)
      setError("Network error. Switching to demo mode.")
      setIsDemoMode(true)
      setIsLiveData(false)
      switchDemoCity("New York")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          {/* App Branding */}
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                <Cloud className="h-8 w-8 text-white" aria-hidden="true" />
              </div>
              <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight">WeatherWise</h1>
                <p className="text-white/80 text-sm">Your Smart Weather Companion</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-white">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-2xl font-bold">{location}</h2>
            {isLiveData && (
              <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                <CheckCircle className="h-3 w-3" />
                Live
              </div>
            )}
            {isDemoMode && (
              <div className="flex items-center gap-1 bg-orange-500 text-white px-2 py-1 rounded-full text-xs">
                <AlertTriangle className="h-3 w-3" />
                Demo
              </div>
            )}
          </div>

          <form onSubmit={handleSearch} className="flex gap-2 max-w-sm w-full sm:w-auto">
            <Input
              type="search"
              placeholder={isDemoMode ? "Try: New York, London..." : "Search for any city..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
              aria-label="Search for a city"
            />
            <Button type="submit" variant="secondary" size="icon" aria-label="Search" disabled={loading}>
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Status Alerts */}
        {isLiveData && !error && (
          <Alert className="mb-6 bg-green-50 border-green-200">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-800">Live Weather Data Active</AlertTitle>
            <AlertDescription className="text-green-700">
              You're viewing real-time weather data from OpenWeatherMap!
            </AlertDescription>
          </Alert>
        )}

        {isDemoMode && (
          <Alert className="mb-6 bg-orange-50 border-orange-200">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertTitle className="text-orange-800">Demo Mode Active</AlertTitle>
            <AlertDescription className="text-orange-700">
              Weather API is currently unavailable. Showing sample data. Try the quick city buttons below.
            </AlertDescription>
          </Alert>
        )}

        {error && !isDemoMode && (
          <Alert className="mb-6 bg-red-50 border-red-200">
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        {/* Demo City Switcher */}
        {isDemoMode && (
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-lg">Demo Cities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {Object.keys(demoWeatherData).map((city) => (
                  <Button
                    key={city}
                    variant={currentDemoCity === city ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => switchDemoCity(city)}
                    className={`${
                      currentDemoCity === city
                        ? "bg-white text-blue-600 hover:bg-white/90"
                        : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                    }`}
                  >
                    {city}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Panel Controls */}
        <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-lg">Display Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {Object.entries(visiblePanels).map(([key, visible]) => (
                <Button
                  key={key}
                  variant={visible ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => togglePanel(key as keyof typeof visiblePanels)}
                  className={`flex items-center gap-2 ${
                    visible
                      ? "bg-white text-blue-600 hover:bg-white/90"
                      : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                  }`}
                  aria-pressed={visible}
                  aria-label={`${visible ? "Hide" : "Show"} ${key} weather panel`}
                >
                  {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </header>

      {/* Weather Content */}
      <div className="space-y-6">
        {visiblePanels.current && (
          <section aria-labelledby="current-weather-title">
            <CurrentWeather data={weatherData?.current} loading={loading} />
          </section>
        )}

        {visiblePanels.alerts && (
          <section aria-labelledby="weather-alerts-title">
            <WeatherAlerts data={weatherData?.alerts} loading={loading} />
          </section>
        )}

        {visiblePanels.hourly && (
          <section aria-labelledby="hourly-forecast-title">
            <HourlyForecast data={weatherData?.hourly} loading={loading} />
          </section>
        )}

        {visiblePanels.weekly && (
          <section aria-labelledby="weekly-forecast-title">
            <WeeklyForecast data={weatherData?.daily} loading={loading} />
          </section>
        )}
      </div>
    </div>
  )
}
