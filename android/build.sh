#!/usr/bin/env bash
# Compila un APK firmado de LUMI sin Gradle: aapt + javac + d8 + apksigner.
# Requisitos: JDK 17, Android build-tools 34 y platform android-34; python3 con Pillow.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID_DIR="$ROOT/android"
VERSION_NAME="${VERSION_NAME:-1.1.0}"
VERSION_CODE="${VERSION_CODE:-2}"
BUILD="${BUILD_DIR:-/tmp/lumi-apk-build}"
ANDROID_HOME="${ANDROID_HOME:-/tmp/android-build/sdk}"
JAVA_HOME="${JAVA_HOME:-/tmp/android-build/jdk-17.0.13+11}"
BT="${BUILD_TOOLS:-$ANDROID_HOME/build-tools/34.0.0}"
PLATFORM="${PLATFORM_JAR:-$ANDROID_HOME/platforms/android-34/android.jar}"
KEYSTORE="${LUMI_KEYSTORE:-$HOME/.lumi-signing/release.keystore}"
KS_PASS="${LUMI_KS_PASS:-lumi-release}"
KEY_ALIAS="${LUMI_KEY_ALIAS:-lumi}"
OUT="${1:-$ROOT/dist/LUMI-v${VERSION_NAME}.apk}"

[ -x "$JAVA_HOME/bin/java" ] || { echo "Falta JDK en JAVA_HOME=$JAVA_HOME"; exit 1; }
[ -f "$PLATFORM" ] || { echo "Falta android.jar en $PLATFORM"; exit 1; }
[ -x "$BT/d8" ] || { echo "Falta d8 en $BT"; exit 1; }
export JAVA_HOME PATH="$JAVA_HOME/bin:$PATH"

AAPT=""
if "$BT/aapt" version >/dev/null 2>&1; then AAPT="$BT/aapt"
elif command -v aapt >/dev/null 2>&1; then AAPT="$(command -v aapt)"
else echo "Falta aapt (build-tools o paquete aapt del sistema)"; exit 1; fi

rm -rf "$BUILD"
mkdir -p "$BUILD/assets/www" "$BUILD/res/values" "$BUILD/classes" "$BUILD/dex" "$(dirname "$OUT")"

echo "1/5 Copiando contenido web a assets/www…"
cp "$ROOT/index.html" "$ROOT/sw.js" "$ROOT/manifest.webmanifest" "$BUILD/assets/www/"
cp -R "$ROOT/css" "$ROOT/js" "$ROOT/assets" "$BUILD/assets/www/"
rm -f "$BUILD/assets/www/assets/fonts/_g.css"
cp "$ANDROID_DIR/res/values/"*.xml "$BUILD/res/values/"

echo "2/5 Generando iconos mipmap…"
python3 - "$ROOT/assets/icon-512.png" "$BUILD/res" <<'PY'
import sys, os
from PIL import Image
src, res = sys.argv[1], sys.argv[2]
img = Image.open(src).convert('RGBA')
for name, size in [('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)]:
    d = os.path.join(res, 'mipmap-' + name)
    os.makedirs(d, exist_ok=True)
    img.resize((size, size), Image.LANCZOS).save(os.path.join(d, 'ic_launcher.png'), optimize=True)
PY

echo "3/5 Empaquetando recursos con aapt…"
"$AAPT" package -f \
  -M "$ANDROID_DIR/AndroidManifest.xml" \
  -S "$BUILD/res" \
  -A "$BUILD/assets" \
  -I "$PLATFORM" \
  -F "$BUILD/unsigned.apk" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME"

echo "4/5 Compilando Java y dex…"
find "$ANDROID_DIR/src" -name '*.java' > "$BUILD/sources.txt"
"$JAVA_HOME/bin/javac" -encoding UTF-8 -source 11 -target 11 -Xlint:-options \
  -classpath "$PLATFORM" \
  -d "$BUILD/classes" @"$BUILD/sources.txt"
find "$BUILD/classes" -name '*.class' > "$BUILD/classes.txt"
"$BT/d8" --release --lib "$PLATFORM" --min-api 24 --output "$BUILD/dex" @"$BUILD/classes.txt"
( cd "$BUILD/dex" && "$AAPT" add "$BUILD/unsigned.apk" classes.dex >/dev/null )

# Alinea a 4 bytes las entradas sin comprimir (equivalente a zipalign -p 4)
python3 - "$BUILD/unsigned.apk" "$BUILD/aligned.apk" <<'PY'
import sys, zipfile, struct
src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
pk = None
for i in zin.infolist():
    if i.filename.startswith('META-INF/') and (i.filename.endswith('.SF') or i.filename.endswith('.RSA') or i.filename.endswith('.DSA')):
        continue
with zipfile.ZipFile(dst, 'w') as zout:
    for i in zin.infolist():
        data = zin.read(i.filename)
        zi = zipfile.ZipInfo(i.filename, date_time=i.date_time)
        zi.compress_type = i.compress_type
        zi.external_attr = i.external_attr
        zi.create_system = 3
        zi.internal_attr = i.internal_attr
        extra = b''
        if i.compress_type == zipfile.ZIP_STORED:
            with open(dst, 'rb') as f:
                f.seek(0, 2); pos = f.tell()
            base = pos + 30 + len(i.filename.encode('utf-8'))
            pad = (4 - (base % 4)) % 4
            if pad:
                if pad < 4:
                    extra = b'\x00\x00' + struct.pack('<H', pad) + b'\x00' * pad
                # pad nunca es 0..3 -> cabecera(4)+payload(pad) = 4+pad, múltiplo buscado
        zi.extra = extra
        zout.writestr(zi, data)
PY
mv "$BUILD/aligned.apk" "$BUILD/unsigned.apk"

echo "5/5 Firmando APK…"
if [ ! -f "$KEYSTORE" ]; then
  echo "  Generando keystore nuevo en $KEYSTORE"
  mkdir -p "$(dirname "$KEYSTORE")"
  "$JAVA_HOME/bin/keytool" -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KS_PASS" -keypass "$KS_PASS" \
    -dname "CN=LUMI, OU=KevSam19, O=LUMI, C=MX" >/dev/null 2>&1
fi
rm -f "$OUT"
"$BT/apksigner" sign \
  --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
  --min-sdk-version 24 --v1-signing-enabled true --v2-signing-enabled true \
  --out "$OUT" "$BUILD/unsigned.apk"
"$BT/apksigner" verify --verbose --print-certs "$OUT" | sed -n '1,10p'

echo "APK listo: $OUT ($(du -h "$OUT" | cut -f1))"
