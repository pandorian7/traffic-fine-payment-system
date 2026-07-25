import 'package:flutter/material.dart';
import '../widgets/bottom_navbar.dart';

class FineDetailsScreen extends StatefulWidget {
  final dynamic fine;

  const FineDetailsScreen({super.key, this.fine});

  @override
  State<FineDetailsScreen> createState() => _FineDetailsScreenState();
}

class _FineDetailsScreenState extends State<FineDetailsScreen> {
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
    // Accept both route args and widget constructor fine data
    final routeArgs =
        ModalRoute.of(context)?.settings.arguments as Map<String, dynamic>?;
    final Map<String, dynamic> data =
        routeArgs ??
        (widget.fine as Map<String, dynamic>?) ??
        {
          'reference_number': 'TRF001',
          'violation': 'Speeding (75 km/h zone)',
          'category_description': 'Speeding violation',
          'amount': 5000.0,
          'district_name': 'Galle, Southern',
          'officer_name': 'Inspector S. Fernando',
          'category': 'SPD-A2',
          'issued_at': '12 May 2026',
          'status': 'PENDING',
        };

    // Normalise field names from both backend response and mock data
    final refNumber =
        data['reference_number']?.toString() ?? data['referenceNumber']?.toString() ?? 'N/A';
    final violation =
        data['violation']?.toString() ?? data['category_description']?.toString() ?? 'Traffic Violation';
    final amount = (data['amount'] as num?)?.toDouble() ?? 0.0;
    final district =
        data['district_name']?.toString() ?? data['district']?.toString() ?? 'N/A';
    final officer =
        data['officer_name']?.toString() ?? data['officer']?.toString() ?? 'N/A';
    final category =
        data['category']?.toString() ?? 'N/A';
    final issuedDate =
        data['issued_at']?.toString() ?? data['issued_date']?.toString() ?? 'N/A';
    final status = data['status']?.toString() ?? 'PENDING';
    final isPending = status == 'PENDING';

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
          "Fine Details",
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
              padding: const EdgeInsets.symmetric(
                horizontal: 24.0,
                vertical: 10.0,
              ),
              child: Column(
                children: [
                  // Blue Summary Card Header
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: const Color(0xFF0077E6),
                      borderRadius: BorderRadius.circular(24),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              "TOTAL DUE",
                              style: TextStyle(
                                color: Colors.white.withValues(alpha: 0.7),
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                letterSpacing: 0.5,
                              ),
                            ),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 12,
                                vertical: 6,
                              ),
                              decoration: BoxDecoration(
                                color: isPending
                                    ? const Color(0xFFF59E0B)
                                    : const Color(0xFF10B981),
                                borderRadius: BorderRadius.circular(20),
                              ),
                              child: Text(
                                status,
                                style: const TextStyle(
                                  color: Colors.white,
                                  fontSize: 11,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Text(
                          "Rs. ${amount.toStringAsFixed(0)}",
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 32,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          "Ref: $refNumber · Issued $issuedDate",
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.7),
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),

                  // Detail Cards
                  _buildDetailCard(Icons.description_outlined, "Violation", violation),
                  _buildDetailCard(Icons.location_on_outlined, "District", district),
                  _buildDetailCard(Icons.person_outline, "Officer", officer),
                  _buildDetailCard(Icons.credit_card_outlined, "Category", category),
                ],
              ),
            ),
          ),

          // Pay Now Button (only shown for pending fines)
          if (isPending)
            Padding(
              padding: const EdgeInsets.symmetric(
                horizontal: 24.0,
                vertical: 16.0,
              ),
              child: SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.pushNamed(context, '/payment', arguments: data);
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0077E6),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(18),
                    ),
                    elevation: 0,
                  ),
                  child: Text(
                    "Pay Now · Rs. ${amount.toStringAsFixed(0)}",
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 0, onTap: _handleNavBar),
    );
  }

  Widget _buildDetailCard(IconData icon, String label, String? value) {
    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: const Color(0xFFF1F5F9),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: const Color(0xFF0077E6), size: 22),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: const TextStyle(color: Colors.grey, fontSize: 12),
                ),
                const SizedBox(height: 3),
                Text(
                  value ?? '-',
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 15,
                    color: Colors.black87,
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
