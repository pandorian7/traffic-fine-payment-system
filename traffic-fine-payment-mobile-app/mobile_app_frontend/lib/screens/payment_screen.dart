import 'package:flutter/material.dart';
import '../core/api_client.dart';
import 'payment_success_screen.dart';

class PaymentScreen extends StatefulWidget {
  final dynamic fine;

  const PaymentScreen({super.key, required this.fine});

  @override
  State<PaymentScreen> createState() => _PaymentScreenState();
}

class _PaymentScreenState extends State<PaymentScreen> {
  final cardController = TextEditingController();
  bool loading = false;

  void payNow() async {
    setState(() => loading = true);

    try {
      await ApiClient.dio.post("/payments", data: {
        "fineId": widget.fine['id'],
        "amount": widget.fine['amount']
      });

      if (!mounted) return;

      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (_) => PaymentSuccessScreen(fine: widget.fine),
        ),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text("Payment failed")),
      );
    }

    setState(() => loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Payment")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            TextField(
              controller: cardController,
              decoration: const InputDecoration(labelText: "Card Number"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: loading ? null : payNow,
              child: Text(loading ? "Processing..." : "Confirm Payment"),
            )
          ],
        ),
      ),
    );
  }
}