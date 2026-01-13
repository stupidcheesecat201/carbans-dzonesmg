import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:image_picker/image_picker.dart';

class NewDepositCapturePage extends StatefulWidget {
  const NewDepositCapturePage({super.key});

  @override
  State<NewDepositCapturePage> createState() => _NewDepositCapturePageState();
}

class _NewDepositCapturePageState extends State<NewDepositCapturePage> {
  XFile? _image;
  final _picker = ImagePicker();

  Future<void> _pick(ImageSource source) async {
    final img = await _picker.pickImage(source: source, imageQuality: 85);
    if (img == null) return;
    setState(() => _image = img);

    // lanjut ke review (nanti bawa path / bytes via controller)
    context.go('/deposit/review');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Capture Sampah')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            const Text('Pilih sumber gambar'),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: FilledButton.icon(
                    onPressed: () => _pick(ImageSource.camera),
                    icon: const Icon(Icons.camera_alt),
                    label: const Text('Kamera'),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () => _pick(ImageSource.gallery),
                    icon: const Icon(Icons.photo_library),
                    label: const Text('Galeri'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            if (_image != null) Text('Selected: ${_image!.name}'),
          ],
        ),
      ),
    );
  }
}
