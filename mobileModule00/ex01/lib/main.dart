import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override 
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ex01', 
        home: const MyHomePage(),
    );
  }
}
class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key});

  @override
  State<MyHomePage> createState() => State_of_MyHomePage();
}

class State_of_MyHomePage extends State<MyHomePage> {
  bool is_cliked = false;

  void _toggleText() {
    setState(() {
      is_cliked = !is_cliked;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment:
            MainAxisAlignment.center,
            children: <Widget>[
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Colors.green,
                  borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                is_cliked ? 'Hello Word!' : 'A simple text',
                style: const TextStyle(
                  fontSize: 24,
                  color: Colors.white,
                ),
              ),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: _toggleText,
              child: const Text(
                'Press Me',
                style: TextStyle(
                  color: Colors.green),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
