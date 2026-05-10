import 'package:flutter/material.dart';
import '../core/api_client.dart';

class PaymentHistoryScreen extends StatefulWidget {
  const PaymentHistoryScreen({super.key});

  @override
  State<PaymentHistoryScreen> createState() => _PaymentHistoryScreenState();
}

class _PaymentHistoryScreenState extends State<PaymentHistoryScreen> {
  List payments = [];
  bool loading = true;

  void fetchHistory() async {
    final res = await ApiClient.dio.get("/payments/history");

    setState(() {
      payments = res.data;
      loading = false;
    });
  }

  @override
  void initState() {
    super.initState();
    fetchHistory();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Payment History")),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: payments.length,
              itemBuilder: (context, index) {
                final p = payments[index];
                return ListTile(
                  title: Text(p['transaction_id']),
                  subtitle: Text("Rs.${p['amount']} - ${p['status']}"),
                );
              },
            ),
    );
  }
}