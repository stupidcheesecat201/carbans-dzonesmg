import 'package:flutter/material.dart';

class DepositDetailPage extends StatelessWidget {
  const DepositDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    // dummy status
    const status = 'On-chain Pending';
    const txHash = '0x—';

    return Scaffold(
      appBar: AppBar(title: const Text('Detail Setoran')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Card(
          child: ListTile(
            title: const Text('Status'),
            subtitle: Text('$status\nTx: $txHash'),
          ),
        ),
      ),
    );
  }
}
