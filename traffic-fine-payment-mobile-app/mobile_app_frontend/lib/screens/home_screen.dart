import 'package:flutter/material.dart';
import '../core/storage_service.dart';
import 'login_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  void logout(BuildContext context) async {
    await StorageService.clear();

    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (_) => const LoginScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("Home"),
        actions: [
          IconButton(
            onPressed: () => logout(context),
            icon: const Icon(Icons.logout),
          )
        ],
      ),
      body: const Padding(
        padding: EdgeInsets.all(20),
        child: Column(
          children: [
            Text("Welcome Driver"),
            SizedBox(height: 20),
            Card(child: ListTile(title: Text("Search Fine"))),
            Card(child: ListTile(title: Text("Payment History"))),
            Card(child: ListTile(title: Text("Profile"))),
          ],
        ),
      ),
    );
  }
}