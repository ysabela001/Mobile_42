import 'package:flutter/material.dart';


void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

@override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ex02',
      theme: ThemeData(
        scaffoldBackgroundColor: const Color.fromARGB(255, 95, 94, 94)
      ),
    home: const Screen_Cal(),
    );
  }
}

class Screen_Cal extends StatefulWidget {
  const Screen_Cal({super.key});

  @override
  State<Screen_Cal>  createState() => Screen_Cal_State();
}

class Screen_Cal_State extends State<Screen_Cal> {
  String expression = '0';
  String result = '0';

  Widget _buildButton(String text) { 
  return Expanded(
    child: Padding(
      padding: const EdgeInsets.all(2.0),
      child: ElevatedButton(
        style: ElevatedButton.styleFrom(
          backgroundColor: const Color.fromARGB(255, 78, 97, 126),
          padding: const EdgeInsets.all(12.0),
          minimumSize: const Size(0, 0),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12.0),
          ),
        ),
        onPressed: () {
          debugPrint('button pressed :$text');
        },
        child: Center(
          child: Text(
          text,
          style: const TextStyle(
            fontSize: 20,
            color: Colors.black,
            ),
          ),
        ),
      ),
    ),
  );
}

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar:AppBar(
        title: const Text('Calculator'),
        centerTitle: true,
          backgroundColor: const Color.fromARGB(255, 66, 85, 117),
      ),
      body: Column(
        children: [
          SizedBox(
            height: 110,
          child: Padding(
            padding: const EdgeInsets.all(8.0),
            child: Align(
              alignment: Alignment.centerRight,
              child: Text(
                expression,
                style: const TextStyle(
                  fontSize: 40,
                  color: Color.fromARGB(255, 104, 126, 173),
                ),
              ),
            ),
          ),
        ),
        SizedBox(
            height: 110,
            child: Padding(
              padding: const EdgeInsets.all(8.0),
              child: Align(
                alignment: Alignment.centerRight,
                child: Text(
                  result,
                  style: const TextStyle(
                    fontSize: 40,
                    color: Color.fromARGB(255, 104, 126, 173),
                  ),
                ),
              ),
            ),
          ),
          Expanded(
            child: Column(
              children: [
                Expanded(
                  child: Row(
                    children: [
                      _buildButton('7'),
                      _buildButton('8'),
                      _buildButton('9'),
                      _buildButton('C'),
                      _buildButton('AC'),
                    ],
                  ),
                ),
                Expanded(
                  child: Row(
                    children: [
                      _buildButton('4'),
                      _buildButton('5'),
                      _buildButton('6'),
                      _buildButton('+'),
                      _buildButton('-'),
                    ],
                  ),
                ),
                Expanded(
                  child: Row(
                    children: [
                      _buildButton('1'),
                      _buildButton('2'),
                      _buildButton('3'),
                      _buildButton('x'),
                      _buildButton('/'),
                    ],
                  ),
                ),
                Expanded(
                  child: Row(
                    children: [
                      _buildButton('0'),
                      _buildButton('.'),
                      _buildButton('00'),
                      _buildButton('='),
                      const Spacer(),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}