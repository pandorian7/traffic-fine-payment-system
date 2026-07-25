import 'package:flutter/material.dart';
import '../core/api_client.dart';
import '../core/storage_service.dart';
import '../services/auth_service.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    checkLogin();
  }

  void checkLogin() async {
    // Give the branding a moment, and re-validate the stored session in
    // parallel rather than trusting it blindly.
    final splashDelay = Future.delayed(const Duration(seconds: 2));

    String? role;
    if (ApiClient.hasSession) {
      try {
        // Confirms with the backend that the cookie is still valid, and
        // returns the authoritative role rather than a cached guess.
        final profile = await AuthService.getCurrentUser();
        role = (profile['role'] ?? '').toString().toUpperCase();
        await StorageService.saveRole(role);
      } catch (_) {
        // Expired or rejected cookie — fall through to the login screen.
        await ApiClient.clearSession();
        role = null;
      }
    }

    await splashDelay;
    if (!mounted) return;

    if (role == null || role.isEmpty) {
      Navigator.pushReplacementNamed(context, '/login');
    } else if (role == 'OFFICER') {
      Navigator.pushReplacementNamed(context, '/police-home');
    } else {
      Navigator.pushReplacementNamed(context, '/home');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0077E6), // Deep TrafficPay Blue
      body: SafeArea(
        child: Stack(
          children: [
            Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  // App Icon Container
                  Container(
                    width: 100,
                    height: 100,
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.85),
                      borderRadius: BorderRadius.circular(24),
                      border: Border.all(color: Colors.white24, width: 1.5),
                    ),
                    child: const Icon(
                      Icons.shield_outlined,
                      size: 55,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 24),
                  // App Branding
                  const Text(
                    "TrafficPay",
                    style: TextStyle(
                      fontSize: 32,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                      letterSpacing: 0.5,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    "Sri Lanka Police",
                    style: TextStyle(
                      fontSize: 14,
                      color: Colors.white.withValues(alpha: 0.25),
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ],
              ),
            ),
            // Loading Dots Indicators near bottom
            Positioned(
              bottom: 40,
              left: 0,
              right: 0,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Container(
                    width: 6,
                    height: 6,
                    decoration: const BoxDecoration(
                      shape: BoxShape.circle,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(width: 6),
                  Container(
                    width: 6,
                    height: 6,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: Colors.white.withValues(alpha: 0.6),
                    ),
                  ),
                  const SizedBox(width: 6),
                  Container(
                    width: 6,
                    height: 6,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: Colors.white.withValues(alpha: 0.6),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
