import 'package:flutter/material.dart';
import '../core/storage_service.dart';
import '../widgets/bottom_navbar.dart';
import 'home_screen.dart';
import 'fine_search_screen.dart';
import 'payment_history_screen.dart';
import 'profile_screen.dart';
import 'police_home_screen.dart';
import 'issue_fine_screen.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  int _currentIndex = 0;

  /// Role as reported by the backend: OFFICER, ADMIN or USER.
  String _role = 'USER';
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _loadRole();
  }

  Future<void> _loadRole() async {
    final savedRole = await StorageService.getRole();
    if (mounted) {
      setState(() {
        _role = (savedRole ?? 'USER').toUpperCase();
        _loading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) {
      return const Scaffold(
        body: Center(
          child: CircularProgressIndicator(),
        ),
      );
    }

    final isOfficer = _role == 'OFFICER';

    final List<Widget> children = isOfficer
        ? [
            PoliceHomeScreen(onTabChanged: (index) {
              setState(() {
                _currentIndex = index;
              });
            }),
            IssueFineScreen(onTabChanged: (index) {
              setState(() {
                _currentIndex = index;
              });
            }),
            const PaymentHistoryScreen(), // Shows history tab
            const ProfileScreen(),
          ]
        : [
            HomeScreen(onTabChanged: (index) {
              setState(() {
                _currentIndex = index;
              });
            }),
            const FineSearchScreen(),
            const PaymentHistoryScreen(),
            const ProfileScreen(),
          ];

    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: children,
      ),
      bottomNavigationBar: BottomNavBar(
        currentIndex: _currentIndex,
        role: _role,
        onTap: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
      ),
    );
  }
}
