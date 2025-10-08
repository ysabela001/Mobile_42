import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, ScrollView, ImageBackground, Dimensions, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { LineChart, Grid, YAxis, XAxis } from 'react-native-svg-charts';
import * as shape from 'd3-shape';
import { Circle, G, Line, Rect } from 'react-native-svg';


const TemperatureLineChart = ({ hourlyForecast }) => {
  const { width } = Dimensions.get('window');
  const chartWidth = width - 60;


  const data = hourlyForecast.map(item => ({
    temperature: item.temperature,
    time: item.time.getHours()
  }));

  const temperatureData = data.map(item => item.temperature);

  const xLabels = data.map(item => `${item.time}:00`);

  const minTemp = Math.min(...temperatureData) - 2;
  const maxTemp = Math.max(...temperatureData) + 2;

  const Decorator = ({ x, y, data }) => {
    return data.map((value, index) => (
      <Circle
        key={index}
        cx={x(index)}
        cy={y(value)}
        r={4}
        stroke={'#FFA726'}
        fill={'#FFA726'}
      />
    ));
  };


  const CustomGrid = ({ x, y, data, ticks }) => {
    return (
      <G>
        {Array.from({ length: 8 }).map((_, index) => {
          const tick = minTemp + (index * ((maxTemp - minTemp) / 7));
          return (
            <Line
              key={index}
              x1={0}
              x2={chartWidth}
              y1={y(tick)}
              y2={y(tick)}
              stroke={'rgba(255,255,255,0.2)'}
            />
          );
        })}
        {data.map((_, index) => (
          <Line
            key={index}
            y1={0}
            y2={200}
            x1={x(index)}
            x2={x(index)}
            stroke={'rgba(255,255,255,0.2)'}
          />
        ))}
        <Rect
          x={0}
          y={0}
          width={chartWidth}
          height={200}
          fill={'rgba(0,0,0,0.3)'}
        />
      </G>
    );
  };

  return (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Today temperatures</Text>

      <View style={styles.chartWithAxes}>

        <YAxis
          data={temperatureData}
          contentInset={{ top: 10, bottom: 10 }}
          svg={{ fill: 'white', fontSize: 10 }}
          min={minTemp}
          max={maxTemp}
          numberOfTicks={7}
          formatLabel={(value) => `${Math.round(value)}°C`}
          style={{ marginRight: 10, width: 40 }}
        />

        <View style={{ flex: 1 }}>
          <LineChart
            style={{ height: 200 }}
            data={temperatureData}
            contentInset={{ top: 10, bottom: 10, left: 10, right: 10 }}
            svg={{ stroke: '#FFA726', strokeWidth: 2 }}
            curve={shape.curveMonotoneX}
            min={minTemp}
            max={maxTemp}
          >
            <CustomGrid />
            <Decorator />
          </LineChart>

          <XAxis
            data={temperatureData}
            formatLabel={(value, index) => xLabels[index]}
            contentInset={{ left: 10, right: 10 }}
            svg={{ fill: 'white', fontSize: 10 }}
            style={{ height: 30 }}
            numberOfTicks={6}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chartContainer: {
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderRadius: 10,
    margin: 10,
  },
  chartTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  chartWithAxes: {
    flexDirection: 'row',
    height: 230,
  },
});

export const CurrentScreen = ({ coords, weatherData, locationName, locationRegion, locationCountry, styles }) => (
  <ImageBackground
    source={require('./assets/background.jpeg')}
    style={styles.backgroundImage}
    resizeMode="cover"
  >
    <View style={styles.screen}>
      {coords && weatherData ? (
        <View style={styles.weatherContainer}>
          <Text style={styles.CurrentLocationName}>
            {locationName}, {locationRegion}, {locationCountry}
          </Text>
          <Text style={styles.temperatureValue}>
            {weatherData.temperature}°C
          </Text>

          <View style={styles.weatherDescriptionContainer}>
            <Ionicons name="cloud-outline" size={32} color="#3498db" style={styles.weatherIcon} />
            <Text style={styles.weatherDescription}>
              {weatherData.weatherDescription}
            </Text>
          </View>

          <View style={styles.windContainer}>
            <Ionicons name="speedometer-outline" size={32} color="#3498db" />
            <Text style={styles.windText}>
              {weatherData.windSpeed} {weatherData.windSpeedUnit || 'km/h'}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.loadingContainer}>
          <Text style={styles.noDataText}>Loading...</Text>
        </View>
      )}
    </View>
  </ImageBackground>
);

export const TodayScreen = ({ hourlyForecast, locationName, locationRegion, locationCountry, styles }) => {
  const renderHourlyItems = () => {
    if (!hourlyForecast || hourlyForecast.length === 0) return null;
    const items = [];
    let i = 0;

    while (i < hourlyForecast.length) {
      const hourData = hourlyForecast[i];
      let weatherIcon = "sunny-outline";
      if (hourData.weatherDescription.toLowerCase().includes("cloud")) {
        weatherIcon = "cloud-outline";
      } else if (hourData.weatherDescription.toLowerCase().includes("rain")) {
        weatherIcon = "rainy-outline";
      } else if (hourData.weatherDescription.toLowerCase().includes("clear")) {
        weatherIcon = "sunny-outline";
      }

      items.push(
        <View key={i} style={styles.hourlyForecastItem}>
          <Text style={styles.timeText}>
            {hourData.time.getHours().toString().padStart(2, '0')}:00
          </Text>
          <Text style={styles.tempText}>
            Temperature: {hourData.temperature}°C
          </Text>

          <View style={styles.weatherInfoRow}>
            <View style={styles.weatherItemRow}>
              <Ionicons name={weatherIcon} size={20} color="#3498db" style={styles.weatherItemIcon} />
              <Text style={styles.weatherConditionText}>
                {hourData.weatherDescription}
              </Text>
            </View>

            <View style={styles.weatherItemRow}>
              <Ionicons name="speedometer-outline" size={20} color="#3498db" style={styles.weatherItemIcon} />
              <Text style={styles.windSpeedText}>
                {hourData.windSpeed} km/h
              </Text>
            </View>
          </View>
        </View>
      );
      i++;
    }

    return items;
  };

  return (
    <ImageBackground
      source={require('./assets/background.jpeg')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <View style={styles.todayContainer}>
        <View style={styles.locationHeader}>
          <Text style={styles.todayLocationName}>
            {locationName}
            <Text style={styles.locationDetails}>
              {locationRegion ? `, ${locationRegion}` : ''}{locationCountry ? `, ${locationCountry}` : ''}
            </Text>
          </Text>
        </View>

        {hourlyForecast && hourlyForecast.length > 0 ? (
          <ScrollView style={styles.todayContent}>
            <TemperatureLineChart hourlyForecast={hourlyForecast} />
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={true}
              style={{ marginBottom: 10 }}
            >
              <View style={styles.hourlyGrid}>
                {renderHourlyItems()}
              </View>
            </ScrollView>
          </ScrollView>
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No hourly data available</Text>
          </View>
        )}
      </View>
    </ImageBackground>
  );
};

export const WeeklyScreen = ({ weeklyForecast, locationName, locationRegion, locationCountry, styles }) => {
  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${day}/${month}`; 
  };

  const renderWeeklyItems = () => {
    return weeklyForecast.map((dayData, i) => (
      <View key={i} style={styles.dailyItem}>
        <Text style={styles.dateText}>{formatDate(dayData.date)}</Text>
        <View style={styles.tempContainer}>
          <Text style={styles.tempValue}>
            Min: {dayData.minTemperature}°C | Max: {dayData.maxTemperature}°C
          </Text>
        </View>
        <View style={styles.weatherInfoRow}>
          <Ionicons
            name={
              dayData.weatherDescription.toLowerCase().includes('cloud')
                ? 'cloud-outline'
                : dayData.weatherDescription.toLowerCase().includes('rain')
                  ? 'rainy-outline'
                  : 'sunny-outline'
            }
            size={22}
            color="#3498db"
            style={styles.weatherItemIcon}
          />
          <Text style={styles.weatherConditionText}>{dayData.weatherDescription}</Text>
        </View>
      </View>
    ));
  };

  const minTemperatures = weeklyForecast.map((day) => day.minTemperature);
  const maxTemperatures = weeklyForecast.map((day) => day.maxTemperature);
  const daysOfWeek = weeklyForecast.map((day) => formatDate(day.date));

  return (
    <ImageBackground
      source={require('./assets/background.jpeg')}
      style={[styles.screen, { flex: 1 }]}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 20 }}>
        <Text style={styles.locationText}>
          {locationName}
          {locationRegion ? `, ${locationRegion}` : ''}
          {locationCountry ? `, ${locationCountry}` : ''}
        </Text>

        <View style={styles.chartContainerUpdated}>
          <Text style={styles.chartTitle}>Weekly Temperatures</Text>
          <View style={styles.chartWithAxes}>
            <YAxis
              data={[...minTemperatures, ...maxTemperatures]}
              contentInset={{ top: 30, bottom: 30 }}
              svg={{ fill: 'white', fontSize: 10 }}
              numberOfTicks={7}
              formatLabel={(value) => `${value}°C`}
              style={{ marginRight: 15, width: 50 }}
            />
            <View style={{ flex: 1 }}>
              <LineChart
                style={{ height: 250 }}
                data={minTemperatures}
                svg={{ stroke: '#3498db', strokeWidth: 2 }}
                contentInset={{ top: 30, bottom: 30, left: 10, right: 10 }}
                curve={shape.curveMonotoneX}
              >
                {({ x, y, data }) =>
                  data.map((value, index) => (
                    <Circle
                      key={index}
                      cx={x(index)}
                      cy={y(value)}
                      r={4}
                      stroke={'#3498db'}
                      fill={'#3498db'}
                    />
                  ))
                }
              </LineChart>
              <LineChart
                style={StyleSheet.absoluteFill}
                data={maxTemperatures}
                svg={{ stroke: '#FFA726', strokeWidth: 2 }}
                contentInset={{ top: 30, bottom: 30, left: 10, right: 10 }}
                curve={shape.curveMonotoneX}
              >
                {({ x, y, data }) =>
                  data.map((value, index) => (
                    <Circle
                      key={index}
                      cx={x(index)}
                      cy={y(value)}
                      r={4}
                      stroke={'#FFA726'}
                      fill={'#FFA726'}
                    />
                  ))
                }
              </LineChart>
              <XAxis
                style={{ marginTop: 15 }}
                data={daysOfWeek.map((_, index) => index)}
                formatLabel={(value) => daysOfWeek[value]}
                contentInset={{ left: 20, right: 20 }}
                svg={{ fill: 'white', fontSize: 12 }}
                numberOfTicks={Math.min(daysOfWeek.length, 4)}
              />
            </View>
          </View>

          <View style={styles.legendText}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#3498db' }]} />
              {<Text style={styles.legendText}>Min</Text>}
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#FFA726' }]} />
              {<Text style={styles.legendText}>Max</Text>}
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.infoRowContainer}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          {renderWeeklyItems()}
        </ScrollView>
      </ScrollView>
    </ImageBackground>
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
      <ImageBackground
        source={require('./assets/background.jpeg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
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
            <TouchableOpacity
              style={[
                styles.locateButton,
                { opacity: isLoading ? 0.7 : 1 },
                permissionDenied && { backgroundColor: '#ff4444' }
              ]}
              onPress={getCurrentLocation}
              disabled={isLoading}
            >
              <Text style={styles.locateButtonText}>LOCATE</Text>
            </TouchableOpacity>
          </View>

          {suggestions.length > 0 && (
            <View style={styles.suggestionContainer}>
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
                backgroundColor: 'rgba(17, 16, 16, 0)',
                borderTopWidth: 0,
              },
            })}
            sceneContainerStyle={{ backgroundColor: 'transparent' }}
          >
            <Tab.Screen
              name="Current"
              options={{
                title: 'Current',
                headerShown: false,
              }}
            >
              {() => (
                <CurrentScreen
                  coords={coords}
                  weatherData={weatherData}
                  locationName={locationName}
                  locationRegion={locationRegion}
                  locationCountry={locationCountry}
                  styles={styles}
                />
              )}
            </Tab.Screen>
            <Tab.Screen
              name="Today"
              options={{
                title: 'Today',
                headerShown: false,
              }}
            >
              {() => (
                <TodayScreen
                  hourlyForecast={hourlyForecast}
                  locationName={locationName}
                  locationRegion={locationRegion}
                  locationCountry={locationCountry}
                  styles={styles}
                />
              )}
            </Tab.Screen>
            <Tab.Screen
              name="Weekly"
              options={{
                title: 'Weekly',
                headerShown: false,
              }}
            >
              {() => (
                <WeeklyScreen
                  weeklyForecast={weeklyForecast}
                  locationName={locationName}
                  locationRegion={locationRegion}
                  locationCountry={locationCountry}
                  styles={styles}
                />
              )}
            </Tab.Screen>
          </Tab.Navigator>
        </View>
      </ImageBackground>
    </NavigationContainer>
  );
};