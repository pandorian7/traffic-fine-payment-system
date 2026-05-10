import 'package:flutter/material.dart';
import 'home_screen.dart';

class PaymentSuccessScreen extends StatelessWidget {
  final dynamic fine;

  const PaymentSuccessScreen({super.key, required this.fine});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Success")),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.check_circle, color: Colors.green, size: 80),
            const Text("Payment Successful"),
            Text("Reference: ${fine['reference_no']}"),
            Text("Amount: Rs.${fine['amount']}"),

            const SizedBox(height: 20),

            ElevatedButton(
              onPressed: () {
                Navigator.pushAndRemoveUntil(
                  context,
                  MaterialPageRoute(builder: (_) => const HomeScreen()),
                  (route) => false,
                );
              },
              child: const Text("Go Home"),
            )
          ],
        ),
      ),
    );
  }
}