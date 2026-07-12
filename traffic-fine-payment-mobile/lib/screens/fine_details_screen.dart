import 'package:flutter/material.dart';
import 'package:mobile_app_frontend/models/fine.dart';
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
    // Retrieve fine data from widget or navigation arguments
    final fine = widget.fine ??
        (ModalRoute.of(context)?.settings.arguments as Fine?);
    final Map<String, dynamic> data = fine != null
        ? {
            'reference_number': fine.referenceNumber,
            'violation': fine.violation,
            'amount': fine.amount,
            'district': fine.district,
            'officer': fine.officer,
            'category': fine.category,
            'issued_date': fine.issuedDate,
          }
        : {
            'reference_number': 'TRF001',
            'violation': 'Speeding (75 km/h zone)',
            'amount': '5,000',
            'district': 'Galle, Southern',
            'officer': 'Inspector S. Fernando',
            'category': 'SPD-A2',
            'issued_date': '12 May 2026',
          };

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
                  // Blue Summary Bill Box Header Block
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
                                color: Colors.white.withValues(alpha: 0.2),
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
                                color: const Color(0xFFF59E0B),
                                borderRadius: BorderRadius.circular(20),
                              ),
                              child: const Text(
                                "PENDING",
                                style: TextStyle(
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
                          "Rs. ${data['amount']}",
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 32,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          "Ref: ${data['reference_number']} · Issued ${data['issued_date'] ?? '12 May 2026'}",
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.2),
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),

                  // Metadata Detail Rows
                  _buildDetailCard(
                    Icons.description_outlined,
                    "Violation",
                    data['violation'],
                  ),
                  _buildDetailCard(
                    Icons.location_on_outlined,
                    "District",
                    data['district'] ?? "Galle, Southern",
                  ),
                  _buildDetailCard(
                    Icons.person_outline,
                    "Officer",
                    data['officer'] ?? "Inspector S. Fernando",
                  ),
                  _buildDetailCard(
                    Icons.credit_card_outlined,
                    "Category",
                    data['category'] ?? "SPD-A2",
                  ),
                ],
              ),
            ),
          ),

          // Action Execution Footer Panel Block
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
                  "Pay Now · Rs. ${data['amount']}",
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
