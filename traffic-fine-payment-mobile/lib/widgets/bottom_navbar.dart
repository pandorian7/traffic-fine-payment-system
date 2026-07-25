import 'package:flutter/material.dart';

class BottomNavBar extends StatelessWidget {
  final int currentIndex;
  final Function(int) onTap;

  /// Role as reported by the backend: OFFICER, ADMIN or USER.
  final String role;

  const BottomNavBar({
    super.key,
    required this.currentIndex,
    required this.onTap,
    this.role = 'USER',
  });

  @override
  Widget build(BuildContext context) {
    final isOfficer = role.toUpperCase() == 'OFFICER';
    return BottomNavigationBar(
      currentIndex: currentIndex,
      onTap: onTap,
      type: BottomNavigationBarType.fixed,
      backgroundColor: Colors.white,
      selectedItemColor: const Color(0xFF0077E6),
      unselectedItemColor: Colors.grey,
      elevation: 8,
      items: [
        const BottomNavigationBarItem(
          icon: Icon(Icons.home_outlined),
          activeIcon: Icon(Icons.home),
          label: 'Home',
        ),
        BottomNavigationBarItem(
          icon: Icon(isOfficer ? Icons.add_circle_outline : Icons.receipt_long_outlined),
          activeIcon: Icon(isOfficer ? Icons.add_circle : Icons.receipt_long),
          label: isOfficer ? 'Issue Fine' : 'Fines',
        ),
        const BottomNavigationBarItem(
          icon: Icon(Icons.history_outlined),
          activeIcon: Icon(Icons.history),
          label: 'History',
        ),
        const BottomNavigationBarItem(
          icon: Icon(Icons.person_outline),
          activeIcon: Icon(Icons.person),
          label: 'Profile',
        ),
      ],
    );
  }
}
