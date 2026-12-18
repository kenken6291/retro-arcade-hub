/**
 * RETRO ARCADE HUB - 設定ファイル
 * GASのURLやバージョン情報はここだけを書き換えてください。
 * （GASを再デプロイしてURLが変わった場合も、このファイルのみ修正）
 */
window.APP_CONFIG = Object.freeze({
  // 会員管理システム（Google Apps Script ウェブアプリ）のURL
  GAS_URL: 'https://script.google.com/macros/s/AKfycbyS2YbMuVF8GMuELaYh5YvyszRlcWU5MBxlEMFMX9CsT2-EbX6a6cs-_xiRsheLmj_mSw/exec',

  // バージョン情報（更新のたびに書き換え）
  APP_VERSION: '1.22.1',
  BUILD_DATE: '2026-12-19',
  RELEASE_NOTE: 'ログイン後のパスワード変更機能を追加（正規会員）／ログイン画面にバージョン表示'
});
