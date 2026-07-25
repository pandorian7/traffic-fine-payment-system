import 'package:flutter/material.dart';
import '../core/api_client.dart';
import '../services/auth_service.dart';
import '../core/storage_service.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  Map<String, dynamic>? profileData;
  bool loading = true;
  String _userRole = 'Driver';

  @override
  void initState() {
    super.initState();
    _loadRoleAndProfile();
  }

  Future<void> _loadRoleAndProfile() async {
    final role = await StorageService.getRole();
    if (role != null) {
      setState(() {
        _userRole = role;
      });
    }
    loadProfile();
  }

  Future<void> loadProfile() async {
    setState(() => loading = true);
    try {
      final data = await AuthService.getCurrentUser();
      setState(() {
        profileData = data;
      });
    } catch (e) {
      debugPrint("Failed to load profile: $e");
      if (!mounted) return;
      setState(() {
        profileData = {
          'full_name': _userRole == 'OFFICER' ? 'Officer Account' : 'Driver Account',
          'phone_number': 'N/A',
          'email': _userRole == 'OFFICER' ? 'officer@police.lk' : 'driver@example.lk',
        };
      });
    } finally {
      if (mounted) setState(() => loading = false);
    }
  }

  void logout() async {
    await AuthService.logout();
    if (!mounted) return;
    Navigator.pushReplacementNamed(context, '/login');
  }



  String _getInitials(String? name) {
    if (name == null || name.isEmpty) return "DR";
    final parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return "${parts[0][0]}${parts[1][0]}".toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  @override
  Widget build(BuildContext context) {
    final fullName = profileData?['full_name']?.toString() ?? (_userRole == 'Police Officer' ? 'Officer' : 'Driver');
    final email = profileData?['email']?.toString() ?? 'N/A';

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8FAFF),
        elevation: 0,
        automaticallyImplyLeading: false,
        title: const Text(
          "Profile",
          style: TextStyle(
            color: Colors.black,
            fontWeight: FontWeight.bold,
            fontSize: 18,
          ),
        ),
      ),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 12.0),
              child: Column(
                children: [
                  // User Header Card
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                    ),
                    child: Column(
                      children: [
                        CircleAvatar(
                          radius: 36,
                          backgroundColor:
                              const Color(0xFF0077E6).withValues(alpha: 0.15),
                          child: Text(
                            _getInitials(fullName),
                            style: const TextStyle(
                              fontSize: 22,
                              fontWeight: FontWeight.bold,
                              color: Color(0xFF0077E6),
                            ),
                          ),
                        ),
                        const SizedBox(height: 16),
                        Text(
                          fullName,
                          style: const TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: Colors.black87,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          _userRole == 'Police Officer' ? "Police Account" : "Driver Account",
                          style: const TextStyle(color: Colors.grey, fontSize: 13),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 20),

                  // Profile Data Rows
                  _buildProfileRow("Email", email, Icons.alternate_email_outlined),
                  if (profileData?['phone_number'] != null && profileData!['phone_number'].toString().isNotEmpty)
                    _buildProfileRow(
                      "Phone Number",
                      profileData!['phone_number'].toString(),
                      Icons.phone_outlined,
                    ),
                  if (_userRole == 'OFFICER' && profileData?['badge_number'] != null && profileData!['badge_number'].toString().isNotEmpty)
                    _buildProfileRow(
                      "Badge Number",
                      profileData!['badge_number'].toString(),
                      Icons.badge_outlined,
                    ),
                  if (_userRole != 'OFFICER' && profileData?['license_number'] != null && profileData!['license_number'].toString().isNotEmpty)
                    _buildProfileRow(
                      "Licence Number",
                      profileData!['license_number'].toString(),
                      Icons.card_membership_outlined,
                    ),
                  if (_userRole != 'OFFICER' && profileData?['nic'] != null && profileData!['nic'].toString().isNotEmpty)
                    _buildProfileRow(
                      "NIC",
                      profileData!['nic'].toString(),
                      Icons.assignment_ind_outlined,
                    ),

                  const Spacer(),

                  // Logout Button
                  SizedBox(
                    width: double.infinity,
                    height: 54,
                    child: OutlinedButton.icon(
                      onPressed: logout,
                      icon: const Icon(
                        Icons.logout,
                        color: Colors.redAccent,
                        size: 18,
                      ),
                      label: const Text(
                        "Logout from Device",
                        style: TextStyle(
                          color: Colors.redAccent,
                          fontWeight: FontWeight.bold,
                          fontSize: 15,
                        ),
                      ),
                      style: OutlinedButton.styleFrom(
                        side: BorderSide(color: Colors.red.withValues(alpha: 0.6)),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(14),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                ],
              ),
            ),
    );
  }

  Widget _buildProfileRow(String label, String value, IconData icon) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFE2E8F0)),
      ),
      child: Row(
        children: [
          Icon(icon, color: Colors.grey, size: 20),
          const SizedBox(width: 14),
          Text(label, style: const TextStyle(color: Colors.grey, fontSize: 14)),
          const Spacer(),
          Flexible(
            child: Text(
              value,
              textAlign: TextAlign.right,
              style: const TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 14,
                color: Colors.black87,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
