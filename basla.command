#!/bin/bash
# =====================================================
#  3S Medikal — Tek tıkla başlatma
#  Bu dosyaya çift tıkla; gerisini kendisi halleder.
# =====================================================

# Bu betiğin bulunduğu klasöre geç (klasör yolu asla yanlış olmaz)
cd "$(dirname "$0")"
BASE="$(pwd)"

echo "======================================"
echo "  3S Medikal başlatılıyor"
echo "  Klasör: $BASE"
echo "======================================"
echo ""

# --- 1) Node.js kurulu mu? ---
if ! command -v node >/dev/null 2>&1; then
  echo "HATA: Node.js kurulu değil."
  echo "https://nodejs.org adresinden 'LTS' sürümünü kur, sonra tekrar çift tıkla."
  echo ""
  read -p "Kapatmak için Enter'a bas..."
  exit 1
fi
echo "Node sürümü: $(node -v)"
echo ""

# --- 2) Meşgul portları temizle (yarım kalmış eski sunucular) ---
echo "Portlar temizleniyor (3001 ve 5173)..."
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:5173 | xargs kill -9 2>/dev/null
echo ""

# --- 3) Backend (server) ---
echo ">>> Backend hazırlanıyor..."
cd "$BASE/server" || { echo "HATA: server klasörü bulunamadı."; read -p "Enter..."; exit 1; }
if [ ! -d node_modules ]; then
  echo "Backend paketleri kuruluyor (ilk sefer biraz sürebilir)..."
  npm install || { echo "HATA: Backend kurulumu başarısız."; read -p "Enter..."; exit 1; }
fi
echo "Backend başlatılıyor (port 3001)..."
npm start &
SERVER_PID=$!

# Backend'in gerçekten ayağa kalkmasını bekle
echo "Backend'in hazır olması bekleniyor..."
READY=0
for i in $(seq 1 30); do
  if curl -s http://localhost:3001/api/products >/dev/null 2>&1; then
    echo "Backend HAZIR (http://localhost:3001)"
    READY=1
    break
  fi
  sleep 1
done
if [ "$READY" = "0" ]; then
  echo "UYARI: Backend 30 saniyede yanıt vermedi. Yukarıdaki mesajlara bak."
fi
echo ""

# --- 4) Frontend (client) ---
echo ">>> Frontend hazırlanıyor..."
cd "$BASE/client" || { echo "HATA: client klasörü bulunamadı."; kill $SERVER_PID 2>/dev/null; read -p "Enter..."; exit 1; }
if [ ! -d node_modules ]; then
  echo "Frontend paketleri kuruluyor..."
  npm install || { echo "HATA: Frontend kurulumu başarısız."; kill $SERVER_PID 2>/dev/null; read -p "Enter..."; exit 1; }
fi

# Birkaç saniye sonra tarayıcıyı otomatik aç
( sleep 4; open http://localhost:5173 ) &

echo "Frontend başlatılıyor (port 5173)..."
echo ""
echo "======================================"
echo "  Site birazdan tarayıcıda açılacak:"
echo "  http://localhost:5173"
echo ""
echo "  Kapatmak için bu pencerede Ctrl + C"
echo "======================================"
echo ""

# Frontend'i ön planda çalıştır (bu pencere kapanınca site kapanır)
npm run dev

# Pencere/komut kapanınca backend'i de kapat
kill $SERVER_PID 2>/dev/null
