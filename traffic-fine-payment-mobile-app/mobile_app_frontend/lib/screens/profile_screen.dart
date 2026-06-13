import 'package:flutter/material.dart';
import '../core/storage_service.dart';

class ProfileScreen extends StatelessWidget {

  void logout(BuildContext context) async {
    await StorageService.clear();
    Navigator.pushReplacementNamed(context, '/login');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Profile")),
      body: Column(
        children: [

          Text("Name: Driver User"),
          Text("License: B1234567"),
          Text("Phone: 07XXXXXXXX"),

          ElevatedButton(
            onPressed: () => logout(context),
            child: Text("Logout"),
          )
        ],
      ),
    );
  }
}