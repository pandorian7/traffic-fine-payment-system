import 'package:flutter/material.dart';
import '../services/auth_service.dart' show ApiException;
import '../services/payment_service.dart';
import '../widgets/bottom_navbar.dart';

class PaymentScreen extends StatefulWidget {
  final dynamic fine;
  const PaymentScreen({super.key, this.fine});

  @override
  State<PaymentScreen> createState() => _PaymentScreenState();
}

class _PaymentScreenState extends State<PaymentScreen> {
  bool loading = false;
  String selectedMethod = "MOBILE"; // Maps to PaymentMethod enum in backend

  void payNow() async {
    setState(() => loading = true);

    try {
      final Map<String, dynamic> fineData =
          (widget.fine ?? ModalRoute.of(context)?.settings.arguments)
              as Map<String, dynamic>? ??
              {};

      final referenceNumber =
          fineData['reference_number']?.toString() ?? fineData['referenceNumber']?.toString() ?? '';
      final categoryId =
          (fineData['category_id'] as num?)?.toInt() ?? 1;

      if (referenceNumber.isEmpty) {
        if (!mounted) return;
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('This fine has no reference number to pay against.'),
            backgroundColor: Colors.red,
          ),
        );
        return;
      }

      final result = await PaymentService.processPayment(
        referenceNumber: referenceNumber,
        categoryId: categoryId,
        paymentMethod: selectedMethod,
      );

      if (!mounted) return;
      // Only reached when the backend confirmed the payment. Never navigate to
      // the success screen on failure - the driver would believe the fine was
      // settled and the officer would never receive the SMS.
      Navigator.pushReplacementNamed(context, '/success', arguments: result);
    } on ApiException catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.message), backgroundColor: Colors.red),
      );
    } catch (e) {
      debugPrint("Payment failed: $e");
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Could not reach the server. Your card was not charged.'),
          backgroundColor: Colors.red,
        ),
      );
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
        Navigator.pushNamed(context, '/payment-history');
        break;
      case 3:
        Navigator.pushNamed(context, '/profile');
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    final Map<String, dynamic> fineData =
        (widget.fine ?? ModalRoute.of(context)?.settings.arguments)
            as Map<String, dynamic>? ??
            {};

    final double amount =
        (fineData['amount'] as num?)?.toDouble() ?? 5000.0;
    final double serviceFee = 50.0;
    final double total = amount + serviceFee;

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8FAFF),
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios, color: Colors.black, size: 20),
          onPressed: () => Navigator.pop(context),
        ),
        title: const Text(
          "Payment",
          style: TextStyle(
            color: Colors.black,
            fontWeight: FontWeight.bold,
            fontSize: 18,
          ),
        ),
      ),
      body: Column(
        children: [
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    "SELECT METHOD",
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.bold,
                      color: Colors.grey,
                      letterSpacing: 0.5,
                    ),
                  ),
                  const SizedBox(height: 12),

                  _buildPaymentMethodCard(
                    id: "MOBILE",
                    title: "Mobile Payment",
                    subtitle: "Pay via mobile banking",
                    iconText: "MOB",
                  ),
                  _buildPaymentMethodCard(
                    id: "WEB",
                    title: "Web Payment",
                    subtitle: "Pay via online portal",
                    iconText: "WEB",
                  ),
                  const SizedBox(height: 32),

                  // Price breakdown
                  _buildPriceSummaryRow(
                      "Fine amount", "Rs. ${amount.toStringAsFixed(0)}"),
                  const SizedBox(height: 12),
                  _buildPriceSummaryRow("Service fee", "Rs. ${serviceFee.toStringAsFixed(0)}"),
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 16.0),
                    child: Divider(color: Color(0xFFE2E8F0), thickness: 1),
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        "Total",
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: Colors.black87,
                        ),
                      ),
                      Text(
                        "Rs. ${total.toStringAsFixed(0)}",
                        style: const TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: Colors.black87,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),

          // Confirm Button
          Padding(
            padding: const EdgeInsets.all(24.0),
            child: SizedBox(
              width: double.infinity,
              height: 56,
              child: ElevatedButton.icon(
                onPressed: loading ? null : payNow,
                icon: loading
                    ? const SizedBox.shrink()
                    : const Icon(
                        Icons.lock_outline,
                        color: Colors.white,
                        size: 18,
                      ),
                label: loading
                    ? const CircularProgressIndicator(color: Colors.white)
                    : const Text(
                        "Confirm Payment",
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF0077E6),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                  ),
                  elevation: 0,
                ),
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 0, onTap: _handleNavBar),
    );
  }

  Widget _buildPaymentMethodCard({
    required String id,
    required String title,
    required String subtitle,
    required String iconText,
  }) {
    final bool isSelected = selectedMethod == id;
    return GestureDetector(
      onTap: () => setState(() => selectedMethod = id),
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: isSelected ? const Color(0xFF0077E6) : Colors.grey.withValues(alpha: 0.5),
            width: isSelected ? 2 : 1,
          ),
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration: BoxDecoration(
                color: const Color(0xFF1E293B),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                iconText,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 10,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 0.5,
                ),
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 14,
                      color: Colors.black87,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    subtitle,
                    style: const TextStyle(color: Colors.grey, fontSize: 12),
                  ),
                ],
              ),
            ),
            Container(
              width: 20,
              height: 20,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(
                  color: isSelected
                      ? const Color(0xFF0077E6)
                      : Colors.grey.withValues(alpha: 0.5),
                  width: isSelected ? 6 : 2,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildPriceSummaryRow(String label, String value) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: const TextStyle(color: Colors.grey, fontSize: 14)),
        Text(
          value,
          style: const TextStyle(
            fontWeight: FontWeight.w500,
            fontSize: 14,
            color: Colors.black87,
          ),
        ),
      ],
    );
  }
}
