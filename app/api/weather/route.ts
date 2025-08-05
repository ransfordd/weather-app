import { type NextRequest, NextResponse } from "next/server"

const API_KEY = "a41974bef6ed509a3f02260ac264fd8a"
const BASE_URL = "https://api.openweathermap.org/data/2.5"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get("city") || "New York"

  try {
    console.log("Fetching weather for city:", city)
    console.log("API Key (first 8 chars):", API_KEY.substring(0, 8))

    // Test the API key first with a simple request
    const testUrl = `${BASE_URL}/weather?q=London&appid=${API_KEY}&units=imperial`
    console.log("Testing API with URL:", testUrl)

    const testResponse = await fetch(testUrl, {
      headers: {
        "User-Agent": "WeatherApp/1.0",
      },
    })

    console.log("Test response status:", testResponse.status)
    console.log("Test response headers:", Object.fromEntries(testResponse.headers.entries()))

    // Check if we're getting HTML instead of JSON (indicates API issue)
    const contentType = testResponse.headers.get("content-type")
    if (contentType && contentType.includes("text/html")) {
      console.error("API returned HTML instead of JSON - API key may be invalid or service unavailable")
      return NextResponse.json(
        {
          error: "Weather service unavailable",
          message: "The weather API is currently not responding correctly. Using demo mode.",
          useDemo: true,
        },
        { status: 503 },
      )
    }

    if (!testResponse.ok) {
      console.error("API test failed with status:", testResponse.status)
      const errorText = await testResponse.text()
      console.error("Error response:", errorText.substring(0, 200))

      return NextResponse.json(
        {
          error: "Weather API unavailable",
          message: "Unable to connect to weather service. Using demo mode.",
          useDemo: true,
        },
        { status: 503 },
      )
    }

    // If test passes, proceed with actual request
    const currentUrl = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`
    console.log("Fetching current weather from:", currentUrl)

    const currentResponse = await fetch(currentUrl, {
      headers: {
        "User-Agent": "WeatherApp/1.0",
      },
    })

    console.log("Current weather response status:", currentResponse.status)

    // Check content type again
    const currentContentType = currentResponse.headers.get("content-type")
    if (currentContentType && currentContentType.includes("text/html")) {
      console.error("Current weather API returned HTML instead of JSON")
      return NextResponse.json(
        {
          error: "Weather service error",
          message: "Weather service returned invalid response. Using demo mode.",
          useDemo: true,
        },
        { status: 503 },
      )
    }

    if (!currentResponse.ok) {
      const errorText = await currentResponse.text()
      console.error("Current weather API error:", currentResponse.status, errorText.substring(0, 200))

      if (currentResponse.status === 401) {
        return NextResponse.json(
          {
            error: "API authentication failed",
            message: "Invalid API key. Using demo mode.",
            useDemo: true,
          },
          { status: 401 },
        )
      } else if (currentResponse.status === 404) {
        return NextResponse.json({ error: "City not found" }, { status: 404 })
      } else {
        return NextResponse.json(
          {
            error: "Weather service error",
            message: "Weather service temporarily unavailable. Using demo mode.",
            useDemo: true,
          },
          { status: 503 },
        )
      }
    }

    const currentData = await currentResponse.json()
    console.log("Current weather data received for:", currentData.name)

    const { lat, lon } = currentData.coord

    // Get forecast data using coordinates
    const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    console.log("Fetching forecast from:", forecastUrl)

    const forecastResponse = await fetch(forecastUrl, {
      headers: {
        "User-Agent": "WeatherApp/1.0",
      },
    })

    console.log("Forecast response status:", forecastResponse.status)

    let forecastData = null
    if (forecastResponse.ok) {
      const forecastContentType = forecastResponse.headers.get("content-type")
      if (forecastContentType && !forecastContentType.includes("text/html")) {
        forecastData = await forecastResponse.json()
        console.log("Forecast data received, items:", forecastData.list?.length || 0)
      }
    } else {
      console.error("Forecast API error:", forecastResponse.status)
    }

    // Helper function to get wind direction
    const getWindDirection = (degrees: number): string => {
      const directions = [
        "N",
        "NNE",
        "NE",
        "ENE",
        "E",
        "ESE",
        "SE",
        "SSE",
        "S",
        "SSW",
        "SW",
        "WSW",
        "W",
        "WNW",
        "NW",
        "NNW",
      ]
      const index = Math.round(degrees / 22.5) % 16
      return directions[index]
    }

    // Process and structure the data
    const weatherData = {
      current: {
        name: currentData.name,
        country: currentData.sys.country,
        temp: Math.round(currentData.main.temp),
        feels_like: Math.round(currentData.main.feels_like),
        humidity: currentData.main.humidity,
        pressure: (currentData.main.pressure * 0.02953).toFixed(2),
        visibility: Math.round((currentData.visibility || 10000) * 0.000621371),
        wind_speed: Math.round(currentData.wind?.speed || 0),
        wind_deg: currentData.wind?.deg || 0,
        wind_direction: currentData.wind?.deg ? getWindDirection(currentData.wind.deg) : "N/A",
        weather: currentData.weather[0],
        uv_index: 0,
        sunrise: currentData.sys.sunrise,
        sunset: currentData.sys.sunset,
      },
      hourly:
        forecastData?.list?.slice(0, 8).map((item: any) => ({
          dt: item.dt,
          temp: Math.round(item.main.temp),
          weather: item.weather[0],
          time: new Date(item.dt * 1000).toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
          }),
          pop: Math.round((item.pop || 0) * 100),
        })) || [],
      daily: forecastData?.list
        ? forecastData.list
            .filter((_: any, index: number) => index % 8 === 0)
            .slice(0, 7)
            .map((item: any, index: number) => ({
              dt: item.dt,
              temp_max: Math.round(item.main.temp_max),
              temp_min: Math.round(item.main.temp_min),
              weather: item.weather[0],
              pop: Math.round((item.pop || 0) * 100),
              day:
                index === 0
                  ? "Today"
                  : index === 1
                    ? "Tomorrow"
                    : new Date(item.dt * 1000).toLocaleDateString("en-US", { weekday: "long" }),
            }))
        : [],
      alerts: [],
    }

    console.log("Returning weather data for:", weatherData.current.name)
    return NextResponse.json(weatherData)
  } catch (error) {
    console.error("Weather API Error:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch weather data",
        message: "Network error occurred. Using demo mode.",
        details: error instanceof Error ? error.message : "Unknown error",
        useDemo: true,
      },
      { status: 500 },
    )
  }
}
