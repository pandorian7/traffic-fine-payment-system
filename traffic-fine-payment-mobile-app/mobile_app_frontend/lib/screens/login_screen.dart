import 'package:flutter/material.dart';
import '../core/api_client.dart';
import '../core/storage_service.dart';

class LoginScreen extends StatefulWidget {
  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {

  final email = TextEditingController();
  final password = TextEditingController();

  bool loading = false;

  void login() async {
    setState(() => loading = true);

    try {
      final response = await ApiClient.dio.post("/auth/login", data: {
        "email": email.text,
        "password": password.text
      });

      String token = response.data["token"];

      await StorageService.saveToken(token);

      Navigator.pushReplacementNamed(context, '/home');

    } catch (e) {
      print("Login failed: $e");
    }

    setState(() => loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Padding(
        padding: EdgeInsets.all(20),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [

            TextField(
              controller: email,
              decoration: InputDecoration(labelText: "Email"),
            ),

            TextField(
              controller: password,
              obscureText: true,
              decoration: InputDecoration(labelText: "Password"),
            ),

            SizedBox(height: 20),

            ElevatedButton(
              onPressed: loading ? null : login,
              child: Text(loading ? "Loading..." : "Login"),
            )
          ],
        ),
      ),
    );
  }
}