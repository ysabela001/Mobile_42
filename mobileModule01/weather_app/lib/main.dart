import 'package:flutter/material.dart';

void main() {
  runApp(const WeatherApp());
}

class WeatherApp extends StatelessWidget {
  const WeatherApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Weather App',
      home: const ScreenWeather(),
    );
  }
}

class ScreenWeather extends StatefulWidget {
  const ScreenWeather({super.key});

  @override
  State<ScreenWeather> createState() => StateScreenWeather();
}

class StateScreenWeather extends State<ScreenWeather> with SingleTickerProviderStateMixin {
  late TabController _tabController;
  final TextEditingController _searchController = TextEditingController();
  String theDisplayText = ''; 

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
    _searchController.addListener((){ 
      setState(() {
        theDisplayText = _searchController.text.isNotEmpty ? _searchController.text : '';
      });
    });
  }

  void _ifGeolocationPressed() {
    setState(() {
      theDisplayText = 'Geolocation';
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Color.fromARGB(255, 90, 108, 119),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(28.0),
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _searchController,
                    decoration: InputDecoration(
                      hintText: 'Search location',
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8.0),
                      ),
                      filled: true,
                      fillColor: const Color.fromARGB(255, 245, 245, 245),
                    ),
                  ),
                ),
                const SizedBox(width: 8.0),
                IconButton(
                  icon: const Icon(Icons.location_on),
                  onPressed: _ifGeolocationPressed, 
                ),
              ],
            ),
          ),
        ),
      ),
      body: TabBarView(
        controller: _tabController, 
          children: [
          Center(child: Text('Currently ${theDisplayText.isEmpty ? '' : '- $theDisplayText'}')),
          Center(child: Text('Today ${theDisplayText.isEmpty ? '' : '- $theDisplayText'}')),
          Center(child: Text('Weekly ${theDisplayText.isEmpty ? '' : '- $theDisplayText'}')),
        ],
      ),
      bottomNavigationBar: BottomAppBar(
        child: TabBar(
          controller: _tabController,
          tabs: const [
            Tab(icon: Icon(Icons.cloud), text: 'Currently'),
            Tab(icon: Icon(Icons.today), text: 'Today'),
            Tab(icon: Icon(Icons.calendar_month), text: 'Weekly'),
          ],
        ),
      ),
    );
  }
}