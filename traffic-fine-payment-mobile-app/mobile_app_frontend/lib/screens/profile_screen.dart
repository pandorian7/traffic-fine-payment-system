import 'package:flutter/material.dart';
import '../core/storage_service.dart';
import 'login_screen.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  void logout(BuildContext context) async {
    await StorageService.clear();

    Navigator.pushAndRemoveUntil(
      context,
      MaterialPageRoute(builder: (_) => const LoginScreen()),
      (route) => false,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Profile")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            const Text("Name: Driver User"),
            const Text("License: B1234567"),
            const Text("Phone: 07XXXXXXXX"),

            const SizedBox(height: 20),

            ElevatedButton(
              onPressed: () => logout(context),
              child: const Text("Logout"),
            )
          ],
        ),
      ),
    );
  }
}