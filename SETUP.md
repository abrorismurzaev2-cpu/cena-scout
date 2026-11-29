# ЦенаСкаут — инструкция по запуску

## 1. Ключи (один файл)

```bash
cp .env.example .env
# Открой .env и заполни все нужные ключи
```

Файл `.env` в `.gitignore` — в репозиторий не попадёт.

## 2. Веб-приложение (Liquid Glass)

Открой `web/index.html` в браузере или задеплой папку `web/`.

## 3. Мобильное приложение (Flutter) → APK

### Debug APK
```bash
cd app
cp ../.env.example .env
flutter pub get
flutter build apk --debug
```
APK: `app/build/app/outputs/flutter-apk/app-debug.apk`

### Release APK
1. Создай keystore:
```bash
keytool -genkey -v -keystore upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
```
2. `app/android/key.properties` (не коммить):
```
storePassword=***
keyPassword=***
keyAlias=upload
storeFile=../upload-keystore.jks
```
3. `flutter build apk --release`

## 4. Безопасность

- Никогда не коммить `.env`, keystore, `key.properties`
- Если токен уже светился в чате — сразу revoke на github.com/settings/tokens
