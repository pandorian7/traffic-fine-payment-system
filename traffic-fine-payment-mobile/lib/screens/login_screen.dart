import 'package:flutter/material.dart';
import '../services/auth_service.dart';
import 'register_screen.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  // Prefilled with your UI values as hardcode placeholders
  final email = TextEditingController();
  final password = TextEditingController();
  bool loading = false;
  String selectedRole = 'Driver';

  void login() async {
    if (email.text.isEmpty || password.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please enter email and password')),
      );
      return;
    }

    setState(() => loading = true);

    try {
      // The role comes from the backend (GET /api/auth/me), not from
      // selectedRole — that toggle is only a UI affordance. Picking
      // "Police Officer" must not be enough to reach the officer screens.
      final role = await AuthService.login(email.text, password.text);

      if (!mounted) return;
      if (role == 'OFFICER') {
        Navigator.pushReplacementNamed(context, '/police-home');
      } else {
        Navigator.pushReplacementNamed(context, '/home');
      }
    } on ApiException catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(e.message)));
    } catch (e) {
      debugPrint("Login failed: $e");
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Could not reach the server. Please try again.'),
        ),
      );
    }

    if (mounted) {
      setState(() => loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xfff8faff),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 40.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 20),
              // Blue Badge Top Left Shield Icon
              Container(
                width: 60,
                height: 60,
                decoration: BoxDecoration(
                  color: const Color(0xFF0077E6),
                  borderRadius: BorderRadius.circular(18),
                ),
                child: const Icon(
                  Icons.shield_outlined,
                  color: Colors.white,
                  size: 32,
                ),
              ),
              const SizedBox(height: 32),
              const Text(
                "Welcome back",
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: Colors.black87,
                ),
              ),
              const SizedBox(height: 4),
              const Text(
                "Sign in to manage traffic fines",
                style: TextStyle(fontSize: 14, color: Colors.grey),
              ),
              const SizedBox(height: 32),

              // Role Selector
              // Container(
              //   width: double.infinity,
              //   padding: const EdgeInsets.all(4),
              //   decoration: BoxDecoration(
              //     color: const Color(0xFFF1F5F9),
              //     borderRadius: BorderRadius.circular(12),
              //   ),
              //   child: Row(
              //     children: [
              //       Expanded(
              //         child: GestureDetector(
              //           onTap: () {
              //             setState(() {
              //               selectedRole = 'Driver';
              //             });
              //           },
              //           child: Container(
              //             padding: const EdgeInsets.symmetric(vertical: 12),
              //             decoration: BoxDecoration(
              //               color: selectedRole == 'Driver'
              //                   ? Colors.white
              //                   : Colors.transparent,
              //               borderRadius: BorderRadius.circular(10),
              //               boxShadow: selectedRole == 'Driver'
              //                   ? [
              //                       BoxShadow(
              //                         color: Colors.black.withValues(alpha: 0.05),
              //                         blurRadius: 4,
              //                         offset: const Offset(0, 2),
              //                       )
              //                     ]
              //                   : [],
              //             ),
              //             child: Center(
              //               child: Text(
              //                 "Driver",
              //                 style: TextStyle(
              //                   fontWeight: selectedRole == 'Driver'
              //                       ? FontWeight.bold
              //                       : FontWeight.normal,
              //                   color: selectedRole == 'Driver'
              //                       ? const Color(0xFF0077E6)
              //                       : Colors.grey,
              //                 ),
              //               ),
              //             ),
              //           ),
              //         ),
              //       ),
              //       Expanded(
              //         child: GestureDetector(
              //           onTap: () {
              //             setState(() {
              //               selectedRole = 'Police Officer';
              //             });
              //           },
              //           child: Container(
              //             padding: const EdgeInsets.symmetric(vertical: 12),
              //             decoration: BoxDecoration(
              //               color: selectedRole == 'Police Officer'
              //                   ? Colors.white
              //                   : Colors.transparent,
              //               borderRadius: BorderRadius.circular(10),
              //               boxShadow: selectedRole == 'Police Officer'
              //                   ? [
              //                       BoxShadow(
              //                         color: Colors.black.withValues(alpha: 0.05),
              //                         blurRadius: 4,
              //                         offset: const Offset(0, 2),
              //                       )
              //                     ]
              //                   : [],
              //             ),
              //             child: Center(
              //               child: Text(
              //                 "Police Officer",
              //                 style: TextStyle(
              //                   fontWeight: selectedRole == 'Police Officer'
              //                       ? FontWeight.bold
              //                       : FontWeight.normal,
              //                   color: selectedRole == 'Police Officer'
              //                       ? const Color(0xFF0077E6)
              //                       : Colors.grey,
              //                 ),
              //               ),
              //             ),
              //           ),
              //         ),
              //       ),
              //     ],
              //   ),
              // ),

              // const SizedBox(height: 32),

              // Email Input Field
              const Text(
                "EMAIL",
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.bold,
                  color: Colors.grey,
                  letterSpacing: 1,
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: email,
                decoration: InputDecoration(
                  hintText: "e.g. driver@example.lk",
                  hintStyle: const TextStyle(color: Colors.grey, fontSize: 14),
                  prefixIcon: const Icon(
                    Icons.mail_outline,
                    color: Colors.grey,
                    size: 20,
                  ),
                  filled: true,
                  fillColor: Colors.white,
                  contentPadding: const EdgeInsets.symmetric(vertical: 16),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
                  ),
                ),
              ),
              const SizedBox(height: 24),

              // Password Input Field
              const Text(
                "PASSWORD",
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.bold,
                  color: Colors.grey,
                  letterSpacing: 1,
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: password,
                obscureText: true,
                decoration: InputDecoration(
                  hintText: "••••••••",
                  hintStyle: const TextStyle(color: Colors.grey, fontSize: 14),
                  prefixIcon: const Icon(
                    Icons.lock_open_outlined,
                    color: Colors.grey,
                    size: 20,
                  ),
                  filled: true,
                  fillColor: Colors.white,
                  contentPadding: const EdgeInsets.symmetric(vertical: 16),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(14),
                    borderSide: const BorderSide(color: Color(0xFFE2E8F0)),
                  ),
                ),
              ),

              // Forgot Password link
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Password reset feature coming soon'),
                      ),
                    );
                  },
                  child: const Text(
                    "Forgot password?",
                    style: TextStyle(
                      color: Color(0xFF0077E6),
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 24),

              // Login Dynamic Button
              SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  onPressed: loading ? null : login,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF0077E6),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                    elevation: 0,
                  ),
                  child: loading
                      ? const CircularProgressIndicator(color: Colors.white)
                      : const Text(
                          "Sign In",
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                ),
              ),
              const SizedBox(height: 24),

              // Register New User Link (Only for Drivers)
              if (selectedRole == 'Driver')
                Center(
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Text(
                        "New user? ",
                        style: TextStyle(color: Colors.grey),
                      ),
                      GestureDetector(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) => RegisterScreen(),
                            ),
                          );
                        },
                        child: const Text(
                          "Register",
                          style: TextStyle(
                            color: Color(0xFF0077E6),
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
