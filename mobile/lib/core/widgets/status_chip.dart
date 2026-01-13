import 'package:flutter/material.dart';

enum DepositStatus {
  saved,
  onChainPending,
  committed,
}

class StatusChip extends StatelessWidget {
  final DepositStatus status;

  const StatusChip({super.key, required this.status});

  @override
  Widget build(BuildContext context) {
    late final Color color;
    late final String label;

    switch (status) {
      case DepositStatus.saved:
        color = Colors.blue;
        label = 'Saved';
        break;
      case DepositStatus.onChainPending:
        color = Colors.orange;
        label = 'On-chain Pending';
        break;
      case DepositStatus.committed:
        color = Colors.green;
        label = 'Committed';
        break;
    }

    return Chip(
      label: Text(
        label,
        style: const TextStyle(color: Colors.white),
      ),
      backgroundColor: color,
      padding: const EdgeInsets.symmetric(horizontal: 8),
    );
  }
}
