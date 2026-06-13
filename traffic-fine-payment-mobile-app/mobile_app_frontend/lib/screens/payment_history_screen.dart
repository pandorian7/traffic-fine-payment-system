import 'package:flutter/material.dart';

class PaymentHistoryScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Payment History")),
      body: ListView(
        children: [
          ListTile(title: Text("TRF001 - Rs.5000 - Paid")),
          ListTile(title: Text("TRF002 - Rs.3000 - Paid")),
        ],
      ),
    );
  }
}