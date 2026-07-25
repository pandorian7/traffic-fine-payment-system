import 'package:flutter/material.dart';
import '../services/fine_service.dart';
import '../widgets/bottom_navbar.dart';

class PaymentHistoryScreen extends StatefulWidget {
  const PaymentHistoryScreen({super.key});

  @override
  State<PaymentHistoryScreen> createState() => _PaymentHistoryScreenState();
}

class _PaymentHistoryScreenState extends State<PaymentHistoryScreen> {
  List<dynamic> paidFines = [];
  bool loading = true;

  @override
  void initState() {
    super.initState();
    loadHistory();
  }

  Future<void> loadHistory() async {
    setState(() => loading = true);
    try {
      final allFines = await FineService.getDriverFines();
      if (allFines.isNotEmpty) {
        setState(() {
          paidFines = allFines.where((f) => f['status'] == 'PAID').toList();
        });
      } else {
        // Fallback mock history data
        setState(() {
          paidFines = [
            {
              "reference_number": "TRF001",
              "category_description": "Speeding Violation",
              "amount": 5000.0,
              "issued_at": "12 May 2026",
              "status": "PAID",
            },
            {
              "reference_number": "TRF982",
              "category_description": "Speeding Violation",
              "amount": 2500.0,
              "issued_at": "28 April 2026",
              "status": "PAID",
            },
          ];
        });
      }
    } catch (e) {
      debugPrint("Failed to load history: $e");
    } finally {
      if (mounted) setState(() => loading = false);
    }
  }

  void _handleNavBar(int index) {
    switch (index) {
      case 0:
        Navigator.pushNamed(context, '/home');
        break;
      case 1:
        Navigator.pushNamed(context, '/search');
        break;
      case 2:
        break; // Already on payment history
      case 3:
        Navigator.pushNamed(context, '/profile');
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8FAFF),
        elevation: 0,
        automaticallyImplyLeading: false,
        title: const Text(
          "Payment History",
          style: TextStyle(
            color: Colors.black,
            fontWeight: FontWeight.bold,
            fontSize: 18,
          ),
        ),
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : paidFines.isEmpty
              ? const Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.history, size: 64, color: Colors.grey),
                      SizedBox(height: 16),
                      Text(
                        "No payment history found",
                        style: TextStyle(color: Colors.grey, fontSize: 16),
                      ),
                    ],
                  ),
                )
              : RefreshIndicator(
                  onRefresh: loadHistory,
                  child: ListView.builder(
                    padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
                    itemCount: paidFines.length,
                    itemBuilder: (context, index) {
                      final item = paidFines[index];
                      final ref =
                          item['reference_number']?.toString() ?? item['ref']?.toString() ?? 'N/A';
                      final type =
                          item['category_description']?.toString() ?? item['type']?.toString() ?? 'Traffic Violation';
                      final amount = (item['amount'] as num?)?.toDouble() ?? 0.0;
                      final date =
                          item['issued_at']?.toString() ?? item['date']?.toString() ?? 'N/A';

                      return Container(
                        margin: const EdgeInsets.only(bottom: 12),
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: const Color(0xFFE2E8F0)),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    ref,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.bold,
                                      fontSize: 15,
                                      color: Colors.black87,
                                    ),
                                  ),
                                  const SizedBox(height: 3),
                                  Text(
                                    "$type · $date",
                                    style: const TextStyle(
                                        color: Colors.grey, fontSize: 12),
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 12),
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.end,
                              children: [
                                Text(
                                  "Rs. ${amount.toStringAsFixed(0)}",
                                  style: const TextStyle(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 15,
                                    color: Colors.black87,
                                  ),
                                ),
                                const SizedBox(height: 3),
                                const Text(
                                  "Paid",
                                  style: TextStyle(
                                    color: Color(0xFF10B981),
                                    fontSize: 12,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      );
                    },
                  ),
                ),
      bottomNavigationBar: BottomNavBar(currentIndex: 2, onTap: _handleNavBar),
    );
  }
}
