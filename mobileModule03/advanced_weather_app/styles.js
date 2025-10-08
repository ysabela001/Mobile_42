import { StyleSheet, StatusBar, Dimensions } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  searchBar: {
    padding: 10,
    backgroundColor: 'rgba(12, 12, 12, 0)',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    zIndex: 10,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 15,
    marginRight: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
  },
  suggestionContainer: {
    zIndex: 1000,
    position: 'absolute',
    top: 60,
    left: 10,
    right: 10,
  },
  suggestionList: {
    maxHeight: 200,
    backgroundColor: 'rgba(235, 232, 232, 0.95)',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: 'rgba(255, 255, 255, 0)',
  },
  suggestionText: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  statusContainer: {
    padding: 10,
    alignItems: 'center',
    backgroundColor: 'rgba(151, 150, 150, 0.54)',
    borderRadius: 8,
    marginVertical: 10,
    zIndex: 5,
  },
  loadingText: {
    color: '#6200ee',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#ff4444',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },

  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
  },

  weatherContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 25,
    borderRadius: 15,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },

  coordsText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },

  temperatureValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 10,
    textAlign: 'center',
  },

  weatherDescription: {
    fontSize: 20,
    color: '#555',
    marginLeft: 8,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
    grap: 20,
  },

  weatherDescriptionContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  weatherIcon: {
    marginRight: 7,
  },

  windContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },

  windText: {
    fontSize: 16,
    color: '#3498db',
    marginLeft: 8,
    fontWeight: '500',
  },

  loadingContainer: {
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 10,
    alignItems: 'center',
  },

  noDataText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },

  locateButton: {
    backgroundColor: '#6200EE',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },

  locateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  hourlyItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },



  dateText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },

  tempRangeText: {
    fontSize: 14,
    color: '#333',
  },

  forecastList: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 10,
  },

  todayContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: 'transparent',
    paddingTop: 10,
  },
  locationHeader: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    marginHorizontal: 10,
    marginBottom: 10,
  },
  currentLocationName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 5,
    textAlign: 'center',
  },
  todayLocationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginVertical: 7,
    padding: 7,
    borderRadius: 8,
  },
  todayContent: {
    flex: 1,
    width: '100%',
  },
  chartContainer: {
    margin: 10,
    padding: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  }, 
  temperatureChart: {
    alignItems: 'center',
    height: 200,
    marginBottom: 5,
  },
  hourlyGrid: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'nowrap',
    gap: 15.
  },
  hourlyForecastItem: { 
    backgroundColor: 'rgba(245, 243, 243, 0.85)',
    padding: 15,
    marginRight: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
    width: 240,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  tempText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 8,
  },

  weatherInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    gap: 30,
  },
  weatherItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  weatherItemIcon: {
    marginRight: 8,
  },
  windSpeedText: {
    fontSize: 14,
    color: '#3498db',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 10,
    margin: 20,
  },
  chartWithAxes: {
    flexDirection: 'row',
    height: 290,
    width: '100%',
    paddingHorizontal: 20,
  },

  hourlyItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  dailyItem: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(250, 248, 248, 0.91)',
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginHorizontal: 18,
    marginVertical: 15,
    borderRadius: 12,
    elevation: 3,
    width: 200,
    height: 120,
  },
  dateText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  tempRangeText: {
    fontSize: 14,
    color: '#333',
  },
  forecastList: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  weatherText: {
    fontSize: 14,
    color: '#333',
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: 'rgba(22, 21, 21, 0.35)',
    borderRadius: 8,

    weeklyContainer: {
      flex: 1,
      width: '100%',
      backgroundColor: 'transparent',
      paddingTop: 10,
    },
    locationHeader: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      borderRadius: 8,
      marginHorizontal: 10,
      marginBottom: 10,
    },
    locationDetails: {
      fontSize: 16,
      fontWeight: 'normal',
      color: 'rgba(255, 255, 255, 0.9)',
    },
    weeklyContent: {
      flex: 1,
      width: '100%',
    },
    legend: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 5,
      paddingTop: 5,
      borderTopWidth: 1,
      borderTopColor: 'rgba(255,255,255,0.2)',
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 10,
    },
    legendColor: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: 5,
    },
    legendText: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    forecastList: {
      padding: 10,
    },
    dateText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#333',
      marginBottom: 10,
    },
    dailyItemContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    weatherIconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    weatherDescription: {
      marginLeft: 10,
      fontSize: 14,
      color: '#333',
      flex: 1,
    },
    temperatureContainer: {
      flexDirection: 'column',
      justifyContent: 'center',
      minWidth: 100,
    },
    tempItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    tempValue: {
      fontSize: 14,
      fontWeight: 'bold',
      marginLeft: 5,
    },
    tempLabel: {
      fontSize: 12,
      fontWeight: 'normal',
      color: '#555',
    },


    dateText: {
      fontSize: 14,
      fontWeight: 'bold',
      color: '#333',
    },
    tempRangeText: {
      fontSize: 14,
      color: '#333',
    },
    weatherItemIcon: {
      marginRight: 8,
    },
    weatherConditionText: {
      fontSize: 14,
      color: '#555',
    },
    infoContainer: {
      backgroundColor: 'rgb(250, 247, 247)',
      padding: 15,
      borderRadius: 10,
      marginTop: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 3,
    },
    chartContainerUpdated: {
      margin: 15,
      padding: 20,
      backgroundColor: 'rgb(235, 210, 210)',
      borderRadius: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 1,
    },
    infoRowContainer: {
      flexDirection: 'row',
      marginTop: 10,
      paddingHorizontal: 10,
    },
  }
});

