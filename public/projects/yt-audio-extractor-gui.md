# Hukam YT MP3 Downloader Pro (v2.0.0 — Rust + Tauri v2)

- **Repository:** https://github.com/hellohukam/yt-audio-extractor-gui
- **Direct Windows NSIS Setup Installer (~3 MB):** https://github.com/hellohukam/yt-audio-extractor-gui/releases/download/v2.0.0/HukamYTMP3Downloader-Setup-v2.0.0.exe
- **Direct Portable EXE (~10.4 MB, Windows x64):** https://github.com/hellohukam/yt-audio-extractor-gui/releases/download/v2.0.0/HukamYTMP3Downloader.exe
- **License:** MIT
- **Stack:** Rust, Tauri v2, TypeScript, yt-dlp, FFmpeg, NSIS

## Summary
Ultra-fast, lightweight Rust + Tauri v2 Windows x64 desktop application powered by `yt-dlp` and FFmpeg for downloading single or bulk YouTube links as high-bitrate MP3 files (up to 320 kbps).

## Key Features
- 1-Click `yt-dlp` Auto-Updater (`yt-dlp -U`) and startup version check
- Automatic `%LOCALAPPDATA%\HukamYTMP3\bin` auto-bootstrap for `yt-dlp.exe` and `ffmpeg.exe`
- Multi-client automatic fallback: `PC/Web -> Android VR/TV -> iOS/Safari -> Android/MWeb -> TV/Embedded`
- Bulk YouTube link import/export via `.txt` files with automatic deduplication
- Built-in Custom Cookies panel (paste raw Netscape cookies with validation, load `cookies.txt`, or use browser cookies with Windows DB lock recovery)
- Flexible save workflow: ask save folder before starting, or stage downloads and Save All MP3s / Export ZIP after completion
