import 'package:flutter/material.dart';
import '../../core/widgets/status_chip.dart';

class HistoryPage extends StatelessWidget {
  const HistoryPage({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Riwayat Setoran'),
      ),
      body: Column(
        children: [
          // Filter (dummy)
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Row(
              children: [
                _FilterChip(label: 'Hari ini', selected: true),
                const SizedBox(width: 8),
                _FilterChip(label: 'Minggu ini'),
                const SizedBox(width: 8),
                _FilterChip(label: 'Bulan ini'),
              ],
            ),
          ),

          const Divider(height: 1),

          // History list
          Expanded(
            child: ListView.separated(
              itemCount: 12, // dummy
              separatorBuilder: (_, __) => const Divider(height: 1),
              itemBuilder: (context, index) {
                return _HistoryListItem(
                  title: 'Plastik PET • 1.${index} kg',
                  subtitle: 'CO₂e: ${(2.7 * (index + 1)).toStringAsFixed(1)} kg • '
                      'Points: ${(2.7 * (index + 1) * 10).round()}',
                  time: 'Hari ini, 10:${index}0',
                  status: index % 3 == 0
                      ? DepositStatus.committed
                      : index % 3 == 1
                          ? DepositStatus.onChainPending
                          : DepositStatus.saved,
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class _HistoryListItem extends StatelessWidget {
  final String title;
  final String subtitle;
  final String time;
  final DepositStatus status;

  const _HistoryListItem({
    required this.title,
    required this.subtitle,
    required this.time,
    required this.status,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return ListTile(
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
      title: Text(
        title,
        style: theme.textTheme.bodyLarge?.copyWith(
          fontWeight: FontWeight.w600,
        ),
      ),
      subtitle: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(height: 4),
          Text(
            subtitle,
            style: theme.textTheme.bodySmall,
          ),
          const SizedBox(height: 4),
          Text(
            time,
            style: theme.textTheme.bodySmall?.copyWith(
              color: theme.hintColor,
            ),
          ),
        ],
      ),
      trailing: StatusChip(status: status),
      onTap: () {
        // TODO: navigate to DepositDetailPage
      },
    );
  }
}

class _FilterChip extends StatelessWidget {
  final String label;
  final bool selected;

  const _FilterChip({
    required this.label,
    this.selected = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return ChoiceChip(
      label: Text(label),
      selected: selected,
      onSelected: (_) {},
      selectedColor: theme.colorScheme.primary.withOpacity(0.15),
      labelStyle: TextStyle(
        color: selected ? theme.colorScheme.primary : null,
        fontWeight: selected ? FontWeight.w600 : FontWeight.normal,
      ),
    );
  }
}
