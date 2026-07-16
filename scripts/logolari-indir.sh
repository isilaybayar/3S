#!/bin/bash
# Marka logolarını eski siteden indirip yerel dosyalara çevirir.
# Kullanım (proje kökünden):  bash scripts/logolari-indir.sh
# Not: set -e YOK — tek bir hata tüm scripti durdurmasın; her dosya ayrı raporlanır.

cd "$(dirname "$0")/.." || exit 1
DEST="client/public/images/brands"
mkdir -p "$DEST"

BASE="https://3smedikal.com/wp-content/uploads/2025/07"

# kaynak dosya | hedef isim
MAP=(
  "4.png|ivoclar-vivadent.png"
  "1.png|renfert.png"
  "3.png|acurata.png"
  "5.png|scheftner.png"
  "6.png|eisenbacher.png"
  "2.png|besmile.png"
  "1-1.png|zubler.png"
  "2-1.png|hbd.png"
  "3-1.png|klasse4.png"
  "4-1.png|kavo.png"
  "5-1.png|hpdent.png"
  "6-1.png|dreve.png"
)

ok=0; fail=0
for item in "${MAP[@]}"; do
  src="${item%%|*}"; dst="${item##*|}"
  # -f: HTTP hatasında (403/404) başarısız say, -L: yönlendirme takip et
  if curl -fL --silent --show-error "$BASE/$src" -o "$DEST/$dst" \
       && [ -s "$DEST/$dst" ]; then
    echo "  ✓ $dst"
    ok=$((ok+1))
  else
    echo "  ✗ $dst  (indirilemedi: $BASE/$src)"
    rm -f "$DEST/$dst"
    fail=$((fail+1))
  fi
done

echo ""
echo "Sonuç: $ok indirildi, $fail başarısız."

if [ "$fail" -eq 0 ]; then
  # Hepsi indiyse brands.json zaten yerel yollara işaret ediyor (elle güncellenmiş).
  echo "Tüm logolar $DEST altında. Backend'i yeniden başlatın (npm start) ve sayfayı yenileyin."
else
  echo "Bazıları inmedi. Muhtemel sebep: ağ/erişim engeli veya dosya adı değişmiş."
  echo "İnen dosyaları görmek için:  ls -la $DEST"
fi
