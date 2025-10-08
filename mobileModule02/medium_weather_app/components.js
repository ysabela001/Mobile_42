import React from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from "@react-navigation/native"; 
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from 'react-native-vector-icons/Ionicons';

export const CurrentScreen = ({ coords, weatherData, locationName, locationRegion, locationCountry, styles }) => (
  <View style={styles.screen}>
    {coords ? (
      <View style={styles.weatherContainer}>
        <Text style={styles.locationText}>
          {locationName}{locationRegion ? `, ${locationRegion}` : ''}{locationCountry ? `, ${locationCountry}` : ''}
        </Text>
        <Text style={styles.coordsText}>
          Coordinates: {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
        </Text>
        {weatherData && (
          <>
            <Text style={styles.tempText}>Temperature: {weatherData.temperature}°C</Text>
            <Text style={styles.weatherText}>Weather: {weatherData.weatherDescription}</Text>
            <Text style={styles.windText}>Wind Speed: {weatherData.windSpeed} {weatherData.windSpeedUnit || 'km/h'}</Text>
          </>
        )}
      </View>
    ) : (
      <Text style={styles.noDataText}>No location data available</Text>
    )}
  </View>
);

export const TodayScreen = ({ hourlyForecast, locationName, locationRegion, locationCountry, styles }) => {
  const renderHourlyItems = () => {
    const items = [];
    let i = 0;
    
    while (i < hourlyForecast.length) {
      const hourData = hourlyForecast[i];
      items.push(
        <View key={i} style={styles.hourlyItem}>
          <Text style={styles.timeText}>
            {hourData.time.getHours()}:00
          </Text>
          <Text style={styles.tempText}>
            Temperature: {hourData.temperature}°C
          </Text>
          <Text style={styles.weatherText}>
            Weather: {hourData.weatherDescription}
          </Text>
          <Text style={styles.windText}>
            Wind Speed: {hourData.windSpeed} km/h
          </Text>
        </View>
      );
      i++;
    }
    
    return items;
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.locationText}>
        {locationName}{locationRegion ? `, ${locationRegion}` : ''}{locationCountry ? `, ${locationCountry}` : ''}
      </Text>
      
      {hourlyForecast && hourlyForecast.length > 0 ? (
        <ScrollView style={styles.forecastList}>
          {renderHourlyItems()}
        </ScrollView>
      ) : (
        <Text style={styles.noDataText}>No hourly data available</Text>
      )}
    </View>
  );
};

export const WeeklyScreen = ({ weeklyForecast, locationName, locationRegion, locationCountry, styles }) => {
  // Função para formatar a data
  const formatDate = (date) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
  };
  
  const renderWeeklyItems = () => {
    const items = [];
    let i = 0;
    
    while (i < weeklyForecast.length) {
      const dayData = weeklyForecast[i];
      items.push(
        <View key={i} style={styles.dailyItem}>
          <Text style={styles.dateText}>
            {formatDate(dayData.date)}
          </Text>
          <Text style={styles.tempRangeText}>
            Temperature: {dayData.minTemperature}°C - {dayData.maxTemperature}°C
          </Text>
          <Text style={styles.weatherText}>
            Weather: {dayData.weatherDescription}
          </Text>
        </View>
      );
      i++;
    }
    
    return items;
  };
  
  return (
    <View style={styles.screen}>
      <Text style={styles.locationText}>
        {locationName}{locationRegion ? `, ${locationRegion}` : ''}{locationCountry ? `, ${locationCountry}` : ''}
      </Text>
      
      {weeklyForecast && weeklyForecast.length > 0 ? (
        <ScrollView style={styles.forecastList}>
          {renderWeeklyItems()}
        </ScrollView>
      ) : (
        <Text style={styles.noDataText}>No weekly data available</Text>
      )}
    </View>
  );
};

export const AppStructure = ({
  styles,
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
  getCurrentLocation,
  fetchCityCoordinates,
  suggestions = [],
  connectionError,
  invalidLocationError,
}) => {
  const Tab = createBottomTabNavigator();

  const renderSuggestion = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.suggestionItem}
        onPress={() => fetchCityCoordinates(item)}
      >
        <Text style={styles.suggestionText}>
          {item.city}, {item.region}, {item.country}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <NavigationContainer>
      <View style={styles.container}>
        <View style={[styles.searchBar, { flexDirection: isLandscape ? 'row' : 'row', flexWrap: isLandscape ? 'wrap' : 'nowrap' }]}>
          <TextInput
            style={[styles.input, { flex: isLandscape ? 0.7 : 1 }]}
            placeholder="Search city"
            value={inputText}
            onChangeText={setInputText}
            editable={!isLoading}
            onSubmitEditing={() => fetchCityCoordinates()}
            returnKeyType="search"
          />
          <Button 
            title="Locate" 
            onPress={getCurrentLocation} 
            disabled={isLoading}
            color={permissionDenied ? '#ff4444' : '#6200ee'}
          />
        </View>

        {suggestions.length > 0 && (
          <View style={{zIndex: 1000, position: 'absolute', top: 60, left: 10, right: 10}}>
            <FlatList
              data={suggestions}
              renderItem={renderSuggestion}
              keyExtractor={(item, index) => `${item.city}-${index}`}
              style={styles.suggestionList}
              keyboardShouldPersistTaps="handled"
              scrollEnabled={true}
              nestedScrollEnabled={true}
            />
          </View>
        )}
        
        {isLoading && (
          <View style={styles.statusContainer}>
            <Text style={styles.loadingText}>Getting location...</Text>
          </View>
        )}
        
        {permissionDenied && !isLoading && (
          <View style={styles.statusContainer}>
            <Text style={styles.errorText}>Location access denied. Search for a city manually.</Text>
          </View>
        )}
        
        {invalidLocationError && !isLoading && (
          <View style={styles.statusContainer}>
            <Text style={styles.errorText}>{invalidLocationError}</Text>
          </View>
        )}
        
        {connectionError && !isLoading && (
          <View style={styles.statusContainer}>
            <Text style={styles.errorText}>{connectionError}</Text>
          </View>
        )}

        <Tab.Navigator
          initialRouteName="Current"
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'Current') iconName = 'cloud';
              else if (route.name === 'Today') iconName = 'today';
              else if (route.name === 'Weekly') iconName = 'calendar';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#6200ee',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              height: isLandscape ? 40 : 50,
              paddingBottom: isLandscape ? 4 : 9,
            },
          })}
        >
          <Tab.Screen 
            name="Current" 
            options={{ title: 'Current', headerShown: false }}
          >
            {() => <CurrentScreen 
              coords={coords} 
              weatherData={weatherData} 
              locationName={locationName}
              locationRegion={locationRegion}
              locationCountry={locationCountry}
              styles={styles} 
            />}
          </Tab.Screen>
          <Tab.Screen 
            name="Today" 
            options={{ title: 'Today', headerShown: false }}
          >
            {() => <TodayScreen 
              hourlyForecast={hourlyForecast}
              locationName={locationName}
              locationRegion={locationRegion}
              locationCountry={locationCountry}
              styles={styles} 
            />}
          </Tab.Screen>
          <Tab.Screen
            name="Weekly" 
            options={{ title: 'Weekly', headerShown: false }}
          >
            {() => <WeeklyScreen 
              weeklyForecast={weeklyForecast}
              locationName={locationName}
              locationRegion={locationRegion}
              locationCountry={locationCountry}
              styles={styles} 
            />}         
          </Tab.Screen>
        </Tab.Navigator>
      </View>
    </NavigationContainer>
  );
};