import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

/// ЦенаСкаут — entry point.
/// Все секреты только из .env. Не хардкодь ключи.
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await dotenv.load(fileName: '.env');
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const CenaScoutApp());
}

class CenaScoutApp extends StatelessWidget {
  const CenaScoutApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ЦенаСкаут',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF00C853),
          brightness: Brightness.dark,
          primary: const Color(0xFF00C853),
          surface: const Color(0xFF0A1628),
        ),
        scaffoldBackgroundColor: const Color(0xFF050B14),
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: const Color(0xFF0A1628),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: Colors.white24),
                    ),
                    child: const Center(
                      child: Text('ЦС',
                          style: TextStyle(
                              color: Color(0xFF00C853),
                              fontWeight: FontWeight.w800,
                              fontSize: 13)),
                    ),
                  ),
                  const SizedBox(width: 12),
                  const Text('ЦенаСкаут',
                      style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
                ],
              ),
              const SizedBox(height: 32),
              const Text('До зарплаты',
                  style: TextStyle(color: Colors.white54, fontSize: 14)),
              const SizedBox(height: 4),
              const Text('12 450 ₽',
                  style: TextStyle(
                      fontSize: 36,
                      fontWeight: FontWeight.w800,
                      color: Color(0xFF00C853))),
              const SizedBox(height: 8),
              const Text('Сэкономлено: +6 840 ₽',
                  style: TextStyle(color: Colors.white70, fontSize: 14)),
              const SizedBox(height: 40),
              _ActionTile(
                  icon: Icons.camera_alt_outlined,
                  title: 'Сканировать чек',
                  subtitle: 'OCR · все сети',
                  onTap: () {}),
              const SizedBox(height: 12),
              _ActionTile(
                  icon: Icons.compare_arrows,
                  title: 'Сравнить цены',
                  subtitle: 'Пятёрочка, Магнит, Лента…',
                  onTap: () {}),
              const SizedBox(height: 12),
              _ActionTile(
                  icon: Icons.restaurant_menu,
                  title: 'Меню на неделю',
                  subtitle: 'Минимальный бюджет',
                  onTap: () {}),
              const Spacer(),
              Text(
                'API: ${dotenv.env['VITE_API_BASE_URL'] ?? 'не задан (.env)'}',
                style: const TextStyle(fontSize: 11, color: Colors.white30),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _ActionTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  const _ActionTile(
      {required this.icon,
      required this.title,
      required this.subtitle,
      required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.white.withOpacity(0.08),
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          child: Row(
            children: [
              Icon(icon, color: const Color(0xFF00C853), size: 28),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title,
                        style: const TextStyle(
                            fontWeight: FontWeight.w600, fontSize: 16)),
                    Text(subtitle,
                        style: const TextStyle(
                            color: Colors.white54, fontSize: 13)),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, color: Colors.white38),
            ],
          ),
        ),
      ),
    );
  }
}
