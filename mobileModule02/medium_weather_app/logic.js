import { useState, useEffect } from 'react';
import { Alert, Dimensions } from 'react-native';
import * as Location from 'expo-location';

const cityCache = {};
let lastRequestTime = 0;

export const useWeatherLogic = () => {
  const [coords, setCoords] = useState(null);
  const [inputText, setInputText] = useState('');
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [weeklyForecast, setWeeklyForecast] = useState([]);
  const [locationName, setLocationName] = useState('');
  const [locationRegion, setLocationRegion] = useState('');
  const [locationCountry, setLocationCountry] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(null);
  const [invalidLocationError, setInvalidLocationError] = useState(null);
  const [isLandscape, setIsLandscape] = useState(
    Dimensions.get('window').width > Dimensions.get('window').height
  );
  const [suggestions, setSuggestions] = useState([]);

  const updateOrientation = () => {
    const { width, height } = Dimensions.get('window');
    setIsLandscape(width > height);
  };

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', updateOrientation);
    return () => subscription?.remove();
  }, []);

  const getCurrentLocation = async () => {
    try {
      setIsLoading(true);

      const { status } = await Location.getForegroundPermissionsAsync();
      if (status !== 'granted') {
        const { status: newStatus } = await Location.requestForegroundPermissionsAsync();
        if (newStatus !== 'granted') {
          setPermissionDenied(true);
          return;
        }
      }

      let location;
      try {
        location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
          timeout: 10000,
        });
      } catch (error) {
        if (
          error.message.includes('Network request failed') ||
          error.message.includes('ENOTFOUND') ||
          error.message.includes('network') ||
          error.code === 'E_LOCATION_TIMEOUT'
        ) {
          const errorMessage = 'The service connection is lost, please check your internet connection or try again later.';
          setConnectionError(errorMessage);
          Alert.alert('Error', errorMessage);
          return;
        }

        if (error.message.includes('permission') || error.code === 'E_LOCATION_UNAVAILABLE') {
          setPermissionDenied(true);
          return;
        }
        Alert.alert('Error', 'Geolocation is not available. Please enable location services in your device settings.');
        return;
      }

      const { latitude, longitude } = location.coords;
      setCoords({ latitude, longitude });
      setPermissionDenied(false);
      setInvalidLocationError(null);

      try {
        await Promise.all([
          fetchWeather(latitude, longitude),
          fetchLocationName(latitude, longitude)
        ]);
      } catch (error) {
        console.error('API error:', error);
        if (error instanceof TypeError && error.message.includes('Network request failed')) {
          const errorMessage = 'Failed to connect to service. Please check your internet connection.';
          setConnectionError(errorMessage);
          Alert.alert('Error', errorMessage);
        } else {
          Alert.alert('Error', 'Failed to load weather data.');
        }
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      Alert.alert('Error', 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchLocationName = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
        {
          headers: {
            'User-Agent': 'WeatherApp/1.0 (contact@example.com)'
          }
        }
      );

      if (!response.ok) throw new Error('Network response was not ok');

      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        const text = await response.text();
        throw new Error(`Unexpected response: ${text.substring(0, 100)}`);
      }

      const data = await response.json();
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county || 'Current Location';
      const region = data.address?.state || data.address?.region || '';
      const country = data.address?.country || '';

      setLocationName(city);
      setLocationRegion(region);
      setLocationCountry(country);
      setConnectionError(null);
      setInvalidLocationError(null);
    } catch (error) {
      console.error('Location name error:', error);
      const errorMessage = 'Failed to connect to location service. Please check your internet connection.';
      setConnectionError(errorMessage);
      Alert.alert('Error', errorMessage);
      setLocationName('Current Location');
      setLocationRegion('');
      setLocationCountry('');
    }
  };

  const fetchWeather = async (latitude, longitude) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&language=pt`
      );

      if (!response.ok) throw new Error('Weather API error');

      const data = await response.json();

      if (data.current) {
        setWeatherData({
          temperature: data.current.temperature_2m || 'N/A',
          weatherCode: data.current.weather_code || 0,
          weatherDescription: getWeatherDescription(data.current.weather_code),
          windSpeed: data.current.wind_speed_10m || 'N/A',
          windSpeedUnit: data.current_units?.wind_speed_10m || 'km/h'
        });
      }

      if (data.hourly) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const hourlyData = [];
        const times = data.hourly.time || [];
        const temps = data.hourly.temperature_2m || [];
        const codes = data.hourly.weather_code || [];
        const winds = data.hourly.wind_speed_10m || [];

        let i = 0;
        while (i < times.length) {
          const forecastDate = new Date(times[i]);
          const currentDate = new Date();

          if (forecastDate.getDate() === currentDate.getDate() &&
            forecastDate.getMonth() === currentDate.getMonth() &&
            forecastDate.getFullYear() === currentDate.getFullYear() &&
            forecastDate.getHours() >= currentDate.getHours()) {
            hourlyData.push({
              time: forecastDate,
              temperature: temps[i],
              weatherCode: codes[i],
              weatherDescription: getWeatherDescription(codes[i]),
              windSpeed: winds[i]
            });
          }
          i++;
        }

        setHourlyForecast(hourlyData);
      }

      if (data.daily) {
        const dailyData = [];
        const times = data.daily.time || [];
        const minTemps = data.daily.temperature_2m_min || [];
        const maxTemps = data.daily.temperature_2m_max || [];
        const codes = data.daily.weather_code || [];

        let i = 0;
        while (i < times.length) {
          dailyData.push({
            date: new Date(times[i]),
            minTemperature: minTemps[i],
            maxTemperature: maxTemps[i],
            weatherCode: codes[i],
            weatherDescription: getWeatherDescription(codes[i])
          });
          i++;
        }

        setWeeklyForecast(dailyData);
      }
      setConnectionError(null);
      setInvalidLocationError(null);
    } catch (error) {
      console.error('Weather error:', error);
      const errorMessage = 'Failed to connect to weather service. Please check your internet connection.';
      setConnectionError(errorMessage);
      Alert.alert('Error', errorMessage);
      setWeatherData(null);
      setHourlyForecast([]);
      setWeeklyForecast([]);
    } finally {
      setIsLoading(false);
    }
  };
  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      56: 'Light freezing drizzle',
      57: 'Dense freezing drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      66: 'Light freezing rain',
      67: 'Heavy freezing rain',
      71: 'Slight snow fall',
      73: 'Moderate snow fall',
      75: 'Heavy snow fall',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    };

    return weatherCodes[code] || 'Unknown';
  };

  const fetchSuggestions = async (query) => {
    if (!query.trim() || query.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const now = Date.now();
      if (now - lastRequestTime < 1000) {
        await new Promise(resolve => setTimeout(resolve, 1000 - (now - lastRequestTime)));
      }
      lastRequestTime = Date.now();
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
        {
          headers: {
            'User-Agent': 'WeatherApp/1.0 (contact@example.com)'
          }
        }
      );
      if (!response.ok) {
        console.log('Nominatim API status:', response.status, response.statusText);
        throw new Error('Geocoding API error');
      }
      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        const text = await response.text();
        throw new Error(`Unexpected response: ${text.substring(0, 100)}`);
      }
      const data = await response.json();
      const suggestionList = [];
      let i = 0;
      while (i < Math.min(data.length, 5)) {
        const item = data[i];
        const cityName = item.display_name?.split(',')[0] || 'Unknown';

        let region = 'Unknown';
        let country = 'Unknown';

        if (item.address) {
          region = item.address.state || item.address.county || item.address.region || 'Unknown';
          country = item.address.country || 'Unknown';
        } else {
          const parts = item.display_name?.split(',').map(part => part.trim()) || [];
          if (parts.length > 1) {
            country = parts[parts.length - 1];
          }
          if (parts.length > 2) {
            region = parts[parts.length - 2];
          }
        }
        suggestionList.push({
          city: cityName,
          region: region,
          country: country,
          lat: parseFloat(item.lat) || 0,
          lon: parseFloat(item.lon) || 0,
        });

        i++;
      }
      setSuggestions(suggestionList);
    } catch (error) {
      console.error('Suggestions error:', error);
      const errorMessage = 'Failed to fetch city suggestions. Please check your internet connection.';
      setConnectionError(errorMessage);
      Alert.alert('Error', errorMessage);
      setSuggestions([]);
    }
  };

  const fetchCityCoordinates = async (selectedCity = null) => {
    let lat, lon, cityName, regionName, countryName;

    if (selectedCity) {
      lat = selectedCity.lat;
      lon = selectedCity.lon;
      cityName = selectedCity.city;
      regionName = selectedCity.region;
      countryName = selectedCity.country;
    } else {
      if (!inputText.trim()) {
        Alert.alert('Error', 'Please enter a city name');
        return;
      }

      try {
        setIsLoading(true);

        if (cityCache[inputText]) {
          const { lat: cachedLat, lon: cachedLon } = cityCache[inputText];
          lat = cachedLat;
          lon = cachedLon;
          cityName = inputText;
        } else {
          const now = Date.now();
          if (now - lastRequestTime < 1000) {
            await new Promise(resolve => setTimeout(resolve, 1000 - (now - lastRequestTime)));
          }
          lastRequestTime = Date.now();

          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(inputText)}`,
            {
              headers: {
                'User-Agent': 'WeatherApp/1.0 (contact@example.com)'
              }
            }
          );

          if (!response.ok) throw new Error('Geocoding API error');

          const contentType = response.headers.get('content-type');
          if (!contentType?.includes('application/json')) {
            const text = await response.text();
            throw new Error(`Unexpected response: ${text.substring(0, 100)}`);
          }

          const data = await response.json();

          if (data.length > 0) {
            const { lat: parsedLat, lon: parsedLon, display_name } = data[0];
            lat = parseFloat(parsedLat);
            lon = parseFloat(parsedLon);

            const parts = display_name.split(',').map(part => part.trim());
            cityName = parts[0] || inputText;

            if (parts.length > 2) {
              regionName = parts[parts.length - 2] || '';
              countryName = parts[parts.length - 1] || '';
            }

            cityCache[inputText] = { lat, lon };
          } else {
            const errorMessage = 'Could not find any result for the supplied address or coordinates.';
            Alert.alert('Error', errorMessage);
            setInvalidLocationError(errorMessage);
            return;
          }
        }
      } catch (error) {
        console.error('City search error:', error);
        const errorMessage = 'Failed to connect to service. Please check your internet connection.';
        setConnectionError(errorMessage);
        Alert.alert('Error', errorMessage);
        return;
      } finally {
        setIsLoading(false);
      }
    }

    setCoords({ latitude: lat, longitude: lon });
    await fetchWeather(lat, lon);

    if (selectedCity) {
      setLocationName(cityName);
      setLocationRegion(regionName);
      setLocationCountry(countryName);
    } else {
      await fetchLocationName(lat, lon);
    }

    setPermissionDenied(false);
    setSuggestions([]);
    setInputText('');
    setInvalidLocationError(null);
  };

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      fetchSuggestions(inputText);
    }, 300);

    return () => clearTimeout(debounceTimeout);
  }, [inputText]);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return {
    coords,
    inputText,
    setInputText,
    permissionDenied,
    weatherData,
    hourlyForecast,
    weeklyForecast,
    locationName,
    locationRegion,
    locationCountry,
    isLoading,
    isLandscape,
    suggestions,
    getCurrentLocation,
    fetchCityCoordinates,
    connectionError,
    invalidLocationError,
  };
};