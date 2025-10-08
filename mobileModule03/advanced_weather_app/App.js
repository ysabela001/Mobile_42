import React from 'react';
import { StatusBar } from 'react-native';
import { AppStructure } from './components';
import { useWeatherLogic } from './logic';
import { styles } from './styles';

export default function App() {
  const weatherLogic = useWeatherLogic();
  
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <AppStructure
        styles={styles}
        coords={weatherLogic.coords}
        inputText={weatherLogic.inputText}
        setInputText={weatherLogic.setInputText}
        permissionDenied={weatherLogic.permissionDenied}
        weatherData={weatherLogic.weatherData}
        hourlyForecast={weatherLogic.hourlyForecast}
        weeklyForecast={weatherLogic.weeklyForecast}
        locationName={weatherLogic.locationName}
        locationRegion={weatherLogic.locationRegion}
        locationCountry={weatherLogic.locationCountry}
        isLoading={weatherLogic.isLoading}
        isLandscape={weatherLogic.isLandscape}
        suggestions={weatherLogic.suggestions}
        getCurrentLocation={weatherLogic.getCurrentLocation}
        fetchCityCoordinates={weatherLogic.fetchCityCoordinates}
        connectionError={weatherLogic.connectionError}
        invalidLocationError={weatherLogic.invalidLocationError}
      />
    </>
  );
}






































