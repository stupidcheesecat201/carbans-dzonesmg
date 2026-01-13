import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class DepositPage extends StatelessWidget {
  const DepositPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Deposit')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Card(
              child: ListTile(
                title: const Text('Mulai Setoran Baru'),
                subtitle: const Text('Ambil foto (kamera) atau pilih dari galeri.'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => context.go('/deposit/capture'),
              ),
            ),
            const SizedBox(height: 12),
            const Card(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: Text(
                  'Guideline Foto:\n'
                  '• Ambil foto dengan pencahayaan cukup\n'
                  '• Fokus ke satu jenis sampah dominan\n'
                  '• Hindari background ramai\n',
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
