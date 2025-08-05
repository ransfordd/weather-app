"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import CurrentWeather from "./CurrentWeather"
import HourlyForecast from "./HourlyForecast"
import WeeklyForecast from "./WeeklyForecast"
import WeatherAlerts from "./WeatherAlerts"

// Mock data for demonstration
const mockWeatherData = {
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
    weather: {
      main: "Clouds",
      description: "partly cloudy",
      icon: "02d",
    },
    uv_index: 5,
  },
  hourly: [
    { dt: 1640995200, temp: 72, weather: { main: "Sun", description: "sunny", icon: "01d" }, time: "12 PM" },
    { dt: 1640998800, temp: 74, weather: { main: "Sun", description: "sunny", icon: "01d" }, time: "1 PM" },
    { dt: 1641002400, temp: 75, weather: { main: "Clouds", description: "partly cloudy", icon: "02d" }, time: "2 PM" },
    { dt: 1641006000, temp: 73, weather: { main: "Clouds", description: "cloudy", icon: "03d" }, time: "3 PM" },
    { dt: 1641009600, temp: 71, weather: { main: "Rain", description: "light rain", icon: "10d" }, time: "4 PM" },
    { dt: 1641013200, temp: 69, weather: { main: "Rain", description: "rain", icon: "10d" }, time: "5 PM" },
    { dt: 1641016800, temp: 68, weather: { main: "Rain", description: "rain", icon: "10d" }, time: "6 PM" },
    { dt: 1641020400, temp: 67, weather: { main: "Clouds", description: "cloudy", icon: "04d" }, time: "7 PM" },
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
}

export default function MockWeatherData() {
  const [showMockData, setShowMockData] = useState(false)

  if (!showMockData) {
    return (
      <Card className="bg-red-50 border-red-200 mb-6">
        <CardHeader>
          <CardTitle className="text-red-800">API Key Issue Detected</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-700 mb-4">
            The OpenWeatherMap API key appears to be invalid or not activated. This could be because:
          </p>
          <ul className="list-disc list-inside text-red-700 mb-4 space-y-1">
            <li>The API key needs to be activated (can take up to 2 hours)</li>
            <li>The API key has expired or reached its limit</li>
            <li>There's a network connectivity issue</li>
          </ul>
          <Button onClick={() => setShowMockData(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
            View Demo with Sample Data
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <p className="text-blue-800 text-center">
            <strong>Demo Mode:</strong> Showing sample weather data. Once your API key is activated, refresh the page to
            see live data.
          </p>
        </CardContent>
      </Card>

      <CurrentWeather data={mockWeatherData.current} loading={false} />
      <WeatherAlerts data={mockWeatherData.alerts} loading={false} />
      <HourlyForecast data={mockWeatherData.hourly} loading={false} />
      <WeeklyForecast data={mockWeatherData.daily} loading={false} />
    </div>
  )
}
