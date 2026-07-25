import 'package:flutter/material.dart';
import '../services/fine_service.dart';
import '../services/auth_service.dart';
import '../widgets/bottom_navbar.dart';

class PoliceHomeScreen extends StatefulWidget {
  const PoliceHomeScreen({super.key});

  @override
  State<PoliceHomeScreen> createState() => _PoliceHomeScreenState();
}

class _PoliceHomeScreenState extends State<PoliceHomeScreen> {
  final ScrollController _scrollController = ScrollController();
  List<dynamic> fines = [];
  bool loading = true;
  double totalIssued = 0.0;
  int issuedCount = 0;

  @override
  void initState() {
    super.initState();
    loadFines();
  }

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  Future<void> loadFines() async {
    setState(() => loading = true);
    try {
      final fetchedFines = await FineService.getIssuedFines();
      if (fetchedFines.isNotEmpty) {
        setState(() {
          fines = fetchedFines;
          calculateTotals();
        });
      } else {
        setState(() {
          fines = [];
          calculateTotals();
        });
      }
    } catch (e) {
      debugPrint("Failed to load fines: $e");
    } finally {
      setState(() => loading = false);
    }
  }

  void calculateTotals() {
    double total = 0.0;
    for (var fine in fines) {
      total += (fine['amount'] as num).toDouble();
    }
    totalIssued = total;
    issuedCount = fines.length;
  }

  void _handleNavBar(int index) {
    switch (index) {
      case 0:
        // Already on home
        break;
      case 1:
        // No search functionality for police in this mock, could map to issue fine
        Navigator.pushNamed(context, '/issue-fine');
        break;
      case 2:
        // History
        break;
      case 3:
        Navigator.pushNamed(context, '/profile');
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0077E6), // Theme Base Color
      body: SafeArea(
        bottom: false,
        child: Column(
          children: [
            // Top Section Content Profile Information
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            "Welcome Officer",
                            style: TextStyle(
                              color: Colors.white.withValues(alpha: 0.6),
                              fontSize: 14,
                            ),
                          ),
                          const SizedBox(height: 4),
                          const Text(
                            "Police Account",
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 22,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ],
                      ),
                      // Circle Monogram Avatar
                      Container(
                        width: 44,
                        height: 44,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: Colors.white.withValues(alpha: 0.2),
                        ),
                        child: const Center(
                          child: Text(
                            "POL",
                            style: TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  // Outstanding Blue Card Summary Box
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: const Color(0xFF1E88E5).withValues(alpha: 0.4),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                        color: Colors.white.withValues(alpha: 0.3),
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "Total Fines Issued",
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.6),
                            fontSize: 13,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          "Rs. ${totalIssued.toStringAsFixed(0)}",
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 28,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          "$issuedCount total fine${issuedCount == 1 ? '' : 's'}",
                          style: TextStyle(
                            color: Colors.white.withValues(alpha: 0.6),
                            fontSize: 12,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            // White Floating Body Frame Container
            Expanded(
              child: Container(
                width: double.infinity,
                decoration: const BoxDecoration(
                  color: Color(0xFFF8FAFF),
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(30),
                    topRight: Radius.circular(30),
                  ),
                ),
                child: loading
                    ? const Center(child: CircularProgressIndicator())
                    : RefreshIndicator(
                        onRefresh: loadFines,
                        child: SingleChildScrollView(
                          controller: _scrollController,
                          physics: const AlwaysScrollableScrollPhysics(),
                          padding: const EdgeInsets.all(24),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              // Grid Cards Selection
                              GridView.count(
                                shrinkWrap: true,
                                physics: const NeverScrollableScrollPhysics(),
                                crossAxisCount: 2,
                                crossAxisSpacing: 16,
                                mainAxisSpacing: 16,
                                childAspectRatio: 1.3,
                                children: [
                                  _buildGridItem(
                                    icon: Icons.add_circle_outline,
                                    label: "Issue Fine",
                                    isActive: true,
                                    onTap: () =>
                                        Navigator.pushNamed(context, '/issue-fine'),
                                  ),
                                  _buildGridItem(
                                    icon: Icons.history,
                                    label: "Issued History",
                                    onTap: () {
                                      _scrollController.animateTo(
                                        250.0,
                                        duration: const Duration(milliseconds: 400),
                                        curve: Curves.easeInOut,
                                      );
                                    },
                                  ),
                                  _buildGridItem(
                                    icon: Icons.qr_code_scanner,
                                    label: "Scan Vehicle",
                                    onTap: () {},
                                  ),
                                  _buildGridItem(
                                    icon: Icons.person_outline,
                                    label: "Profile",
                                    onTap: () =>
                                        Navigator.pushNamed(context, '/profile'),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 32),

                              // Recent Activity Header Title Text
                              const Text(
                                "RECENTLY ISSUED",
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.bold,
                                  color: Colors.grey,
                                  letterSpacing: 0.5,
                                ),
                              ),
                              const SizedBox(height: 16),

                              if (fines.isEmpty)
                                const Padding(
                                  padding: EdgeInsets.symmetric(vertical: 20.0),
                                  child: Center(
                                    child: Text(
                                      "No recent fines issued",
                                      style: TextStyle(color: Colors.grey),
                                    ),
                                  ),
                                )
                              else
                                ListView.separated(
                                  shrinkWrap: true,
                                  physics: const NeverScrollableScrollPhysics(),
                                  itemCount: fines.length,
                                  separatorBuilder: (context, index) =>
                                      const Divider(height: 24, color: Color(0xFFEDF2F7)),
                                  itemBuilder: (context, index) {
                                    final fine = fines[index];
                                    final isPaid = fine['status'] == 'PAID';
                                    return GestureDetector(
                                      onTap: () {
                                        Navigator.pushNamed(
                                          context,
                                          '/details',
                                          arguments: fine,
                                        );
                                      },
                                      child: _buildActivityRow(
                                        fine['reference_number']?.toString() ?? '',
                                        fine['category_description']?.toString() ?? 'Traffic Violation',
                                        "Rs. ${(fine['amount'] as num).toDouble().toStringAsFixed(0)}",
                                        fine['status']?.toString() ?? 'PENDING',
                                        isPaid ? const Color(0xFF10B981) : const Color(0xFFF59E0B),
                                      ),
                                    );
                                  },
                                ),
                            ],
                          ),
                        ),
                      ),
              ),
            ),
          ],
        ),
      ),
      // Styled Modern Bottom Navigation Bar
      bottomNavigationBar: BottomNavBar(currentIndex: 0, onTap: _handleNavBar),
    );
  }

  // Home Feature Action Cards Builder Method
  Widget _buildGridItem({
    required IconData icon,
    required String label,
    bool isActive = false,
    required VoidCallback onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: isActive ? const Color(0xFF0077E6) : const Color(0xFFE2E8F0),
            width: isActive ? 2 : 1,
          ),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: const Color(0xFF1E3A8A), size: 28),
            const SizedBox(height: 12),
            Text(
              label,
              style: const TextStyle(
                fontWeight: FontWeight.w600,
                fontSize: 14,
                color: Colors.black87,
              ),
            ),
          ],
        ),
      ),
    );
  }

  // Transaction Activity Item Layout Component Row
  Widget _buildActivityRow(
    String ref,
    String title,
    String amount,
    String status,
    Color statusColor,
  ) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              ref,
              style: const TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 14,
                color: Colors.black87,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              title,
              style: const TextStyle(color: Colors.grey, fontSize: 12),
            ),
          ],
        ),
        Column(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Text(
              amount,
              style: const TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 14,
                color: Colors.black87,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              status,
              style: TextStyle(
                color: statusColor,
                fontSize: 12,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
      ],
    );
  }
}
