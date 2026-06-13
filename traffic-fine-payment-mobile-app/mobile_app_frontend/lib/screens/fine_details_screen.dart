import 'package:flutter/material.dart';

class FineDetailsScreen extends StatelessWidget {
  final dynamic fine;

  const FineDetailsScreen({super.key, this.fine});

  @override
  Widget build(BuildContext context) {
    final data =
        ModalRoute.of(context)?.settings.arguments as Map<String, dynamic>?;

    if (data == null) {
      return Scaffold(
        appBar: AppBar(
          title: const Text("Fine Details"),
        ),
        body: const Center(
          child: Text("No fine data available"),
        ),
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: const Text("Fine Details"),
      ),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text("Reference: ${data['reference_number']}"),
            Text("Violation: ${data['violation']}"),
            Text("Amount: Rs.${data['amount']}"),

            const SizedBox(height: 20),

            ElevatedButton(
              onPressed: () {
                Navigator.pushNamed(
                  context,
                  '/payment',
                  arguments: data,
                );
              },
              child: const Text("Pay Now"),
            ),
          ],
        ),
      ),
    );
  }
}