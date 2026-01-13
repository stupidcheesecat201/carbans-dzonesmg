import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../core/widgets/metric_tile.dart';

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('CARBANS'),
        actions: [
          IconButton(
            onPressed: () {
              // TODO: refresh stats from API later
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Refresh (dummy)')),
              );
            },
            icon: const Icon(Icons.refresh),
            tooltip: 'Refresh',
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // Header / Greeting
          Text(
            'Ringkasan Minggu Ini',
            style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 4),
          Text(
            'Pantau dampak karbon dari aktivitas bank sampah.',
            style: theme.textTheme.bodyMedium?.copyWith(color: theme.hintColor),
          ),
          const SizedBox(height: 16),

          // Metrics
          const MetricTile(
            label: 'Total CO₂e terselamatkan',
            value: '12.50 kg',
            icon: Icons.eco_outlined,
          ),
          const SizedBox(height: 12),
          const MetricTile(
            label: 'Total setoran',
            value: '38 transaksi',
            icon: Icons.receipt_long_outlined,
          ),
          const SizedBox(height: 12),
          const MetricTile(
            label: 'Top kategori',
            value: 'Plastik PET',
            icon: Icons.recycling_outlined,
          ),

          const SizedBox(height: 16),

          // Top Categories Card (dummy)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Top Categories',
                    style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  _TopCategoryRow(label: 'Plastik PET', value: '45%', icon: Icons.local_drink_outlined),
                  const SizedBox(height: 10),
                  _TopCategoryRow(label: 'Kertas', value: '25%', icon: Icons.description_outlined),
                  const SizedBox(height: 10),
                  _TopCategoryRow(label: 'Logam', value: '18%', icon: Icons.construction_outlined),
                  const SizedBox(height: 10),
                  _TopCategoryRow(label: 'Kaca', value: '12%', icon: Icons.wine_bar_outlined),
                ],
              ),
            ),
          ),

          const SizedBox(height: 16),

          // CTA to Deposit
          SizedBox(
            width: double.infinity,
            child: FilledButton.icon(
              onPressed: () => context.go('/deposit'),
              icon: const Icon(Icons.add_a_photo_outlined),
              label: const Text('Mulai Setoran Baru'),
            ),
          ),
          const SizedBox(height: 10),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton.icon(
              onPressed: () => context.go('/history'),
              icon: const Icon(Icons.history),
              label: const Text('Lihat Riwayat Setoran'),
            ),
          ),

          const SizedBox(height: 16),

          // Note / Hint
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Row(
                children: [
                  Icon(Icons.info_outline, color: theme.colorScheme.primary),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      'Pastikan foto jelas dan fokus ke satu jenis sampah dominan agar hasil AI lebih akurat.',
                      style: theme.textTheme.bodySmall,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _TopCategoryRow extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;

  const _TopCategoryRow({
    required this.label,
    required this.value,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Row(
      children: [
        Container(
          height: 36,
          width: 36,
          decoration: BoxDecoration(
            color: theme.colorScheme.primary.withOpacity(0.1),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(icon, color: theme.colorScheme.primary, size: 20),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(
            label,
            style: theme.textTheme.bodyMedium?.copyWith(fontWeight: FontWeight.w600),
          ),
        ),
        Text(
          value,
          style: theme.textTheme.bodyMedium?.copyWith(color: theme.hintColor),
        ),
      ],
    );
  }
}
