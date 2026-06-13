import 'package:flutter/material.dart';
import '../core/api_client.dart';

class FineSearchScreen extends StatefulWidget {
  @override
  State<FineSearchScreen> createState() => _FineSearchScreenState();
}

class _FineSearchScreenState extends State<FineSearchScreen> {

  final controller = TextEditingController();
  bool loading = false;

  void search() async {
    setState(() => loading = true);

    try {
      final res = await ApiClient.dio.get(
        "/fines/${controller.text}",
      );

      Navigator.pushNamed(
        context,
        '/details',
        arguments: res.data,
      );

    } catch (e) {
      print(e);
    }

    setState(() => loading = false);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Search Fine")),
      body: Padding(
        padding: EdgeInsets.all(20),
        child: Column(
          children: [

            TextField(
              controller: controller,
              decoration: InputDecoration(labelText: "Reference Number"),
            ),

            SizedBox(height: 20),

            ElevatedButton(
              onPressed: loading ? null : search,
              child: Text("Search"),
            )
          ],
        ),
      ),
    );
  }
}