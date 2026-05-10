import 'package:flutter/material.dart';
import 'payment_screen.dart';

class FineDetailsScreen extends StatelessWidget {
  final dynamic fine;

  const FineDetailsScreen({super.key, required this.fine});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Fine Details")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text("Reference: ${fine['reference_no']}"),
            Text("Violation: ${fine['violation']}"),
            Text("Amount: Rs.${fine['amount']}"),
            Text("Status: ${fine['status']}"),
            const SizedBox(height: 20),

            ElevatedButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (_) => PaymentScreen(fine: fine),
                  ),
                );
              },
              child: const Text("Pay Now"),
            )
          ],
        ),
      ),
    );
  }
}