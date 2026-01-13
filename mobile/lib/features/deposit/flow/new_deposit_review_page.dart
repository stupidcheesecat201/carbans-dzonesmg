import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class NewDepositReviewPage extends StatefulWidget {
  const NewDepositReviewPage({super.key});

  @override
  State<NewDepositReviewPage> createState() => _NewDepositReviewPageState();
}

class _NewDepositReviewPageState extends State<NewDepositReviewPage> {
  final _weightCtrl = TextEditingController();
  String _wasteType = 'PET (P1)'; // dummy
  double _confidence = 0.92;      // dummy
  double _co2e = 0;
  int _points = 0;

  @override
  void dispose() {
    _weightCtrl.dispose();
    super.dispose();
  }

  void _calc() {
    final w = double.tryParse(_weightCtrl.text.trim()) ?? 0;
    // dummy factor PET = 2.7, scaling 10
    final factor = 2.7;
    final co2e = w * factor * _confidence;
    final points = (co2e * 10).round();
    setState(() {
      _co2e = co2e;
      _points = points;
    });
  }

  void _submit() {
    // TODO: call backend create deposit
    context.go('/deposit/detail');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Review Setoran')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: ListView(
          children: [
            Card(
              child: ListTile(
                title: Text('Klasifikasi: $_wasteType'),
                subtitle: Text('Confidence: ${(_confidence * 100).toStringAsFixed(0)}%'),
              ),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _weightCtrl,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: 'Berat (kg)',
                hintText: 'contoh: 1.5',
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: _calc,
                    child: const Text('Hitung CO₂e & Points'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Card(
              child: ListTile(
                title: const Text('Estimasi Dampak'),
                subtitle: Text('CO₂e: ${_co2e.toStringAsFixed(2)} kg\nPoints: $_points'),
              ),
            ),
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              child: FilledButton(
                onPressed: _submit,
                child: const Text('Submit Setoran'),
              ),
            )
          ],
        ),
      ),
    );
  }
}
