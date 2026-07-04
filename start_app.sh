#!/usr/bin/env bash
# start_app.sh

PORT=8080
DIR="/data/data/com.termux/files/home/antigravity-note8-app"

echo "=== Memulai Server Aplikasi AgyDroid Note8 ==="
echo "Membuka server di folder: $DIR"
echo "Alamat URL: http://localhost:$PORT"
echo "Tekan Ctrl+C untuk menghentikan server."
echo "==============================================="

python3 -m http.server --directory "$DIR" $PORT
