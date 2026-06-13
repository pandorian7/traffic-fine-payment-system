import 'package:flutter/material.dart';
import '../core/storage_service.dart';

class HomeScreen extends StatelessWidget {

  void logout(BuildContext context) async {
    await StorageService.clear();
    Navigator.pushReplacementNamed(context, '/login');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Home")),
      body: Padding(
        padding: EdgeInsets.all(20),
        child: Column(
          children: [

            Text("Welcome Driver", style: TextStyle(fontSize: 20)),

            SizedBox(height: 20),

            ElevatedButton(
              onPressed: () => Navigator.pushNamed(context, '/search'),
              child: Text("Search Fine"),
            ),

            ElevatedButton(
              onPressed: () => Navigator.pushNamed(context, '/history'),
              child: Text("Payment History"),
            ),

            ElevatedButton(
              onPressed: () => Navigator.pushNamed(context, '/profile'),
              child: Text("Profile"),
            ),

            ElevatedButton(
              onPressed: () => logout(context),
              child: Text("Logout"),
            ),
          ],
        ),
      ),
    );
  }
}