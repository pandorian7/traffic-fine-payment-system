import 'package:flutter/material.dart';
import '../core/api_client.dart';
import 'fine_details_screen.dart';

class FineSearchScreen extends StatefulWidget {
  const FineSearchScreen({super.key});

  @override
  State<FineSearchScreen> createState() => _FineSearchScreenState();
}

class _FineSearchScreenState extends State<FineSearchScreen> {
  final refController = TextEditingController();
  bool loading = false;

  void searchFine() async {
    setState(() => loading = true);

    try {
      final response = await ApiClient.dio.get(
        "/fines/${refController.text}",
      );

      final fine = response.data;

      if (!mounted) return;

      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => FineDetailsScreen(fine: fine),
        ),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text("Fine not found")),
      );
    }

    setState(() => loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Search Fine")),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            TextField(
              controller: refController,
              decoration: const InputDecoration(
                labelText: "Fine Reference Number",
              ),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: loading ? null : searchFine,
              child: Text(loading ? "Searching..." : "Search"),
            )
          ],
        ),
      ),
    );
  }
}