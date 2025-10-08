import 'package:flutter/material.dart';
import 'package:math_expressions/math_expressions.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ex03',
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
  State<Screen_Cal> createState() => Screen_Cal_State();
}

class Screen_Cal_State extends State<Screen_Cal> {
  String expression = '0';
  String result = '0';

  void updateExpression(String value) {
    setState(() {
      if (expression == '0' && value != 'AC' && value != 'C') {
        expression = value;
      } else {
        switch (value) {
          case 'AC':
            expression = '0';
            result = '0';
            break;
          case 'C':
            expression = expression.length > 1
                ? expression.substring(0, expression.length - 1)
                : '0';
            break;
          case '=':
            resultCal();
            break;
          default: 
            expression += value;
        }
      }
    });
  }

  void resultCal() {
    try { 
      String formatVal = expression.replaceAll('x', '*'); 
      ShuntingYardParser p = ShuntingYardParser(); 
      Expression exp = p.parse(formatVal); 
      ContextModel cm = ContextModel();
      double eval = exp.evaluate(EvaluationType.REAL, cm);

      if (eval.isInfinite || eval.isNaN) {
        result = 'ERROR';
      } else {
        result = eval.toStringAsFixed(2);
        if (result.endsWith('.00')) {
          result = result.substring(0, result.length - 3); 
        }
      }
    } catch (e) {
      result = 'ERROR';
    }
    setState(() {});
  }

  Widget _buildButton(String text) {
    return Expanded(
      child: Padding(
        padding: const EdgeInsets.all(2.0),
        child: ElevatedButton(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color.fromARGB(255, 78, 97, 126),
            padding: const EdgeInsets.all(8.0),
            minimumSize: const Size(0, 0),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12.0),
            ),
          ),
          onPressed: () => updateExpression(text),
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
      appBar: AppBar(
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