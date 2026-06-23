// ============================================================
// LINE予約システム構築手順 スライド自動生成
// GASエディタで createSlides() を実行してください
// ============================================================

function createSlides() {
  var presentation = SlidesApp.create('LINE予約システム構築手順');
  var slides = presentation.getSlides();

  // 既存の空スライドを削除
  slides[0].remove();

  // --- スライド1: 表紙 ---
  var s1 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  var bg1 = s1.getBackground();
  bg1.setSolidFill('#1a1a2e');
  addText(s1, '💈 理容店 LINE予約システム\n構築ガイド', 50, 120, 620, 200, 36, '#FFFFFF', true);
  addText(s1, 'LINE公式アカウント × GAS × スプレッドシート\nサーバー費用ゼロで24時間自動予約受付', 50, 320, 620, 80, 16, '#8888CC', false);
  addText(s1, 'Created with Claude Code', 50, 430, 620, 30, 12, '#666688', false);

  // --- スライド2: 完成イメージ ---
  var s2 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s2.getBackground().setSolidFill('#FFFFFF');
  addText(s2, '完成したシステムの全体像', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s2,
    '┌─────────────────────────────────────┐\n' +
    '│  LINE公式アカウント（Messaging API）      │\n' +
    '│          ↕ Webhook                      │\n' +
    '│  Google Apps Script（Code.gs）           │\n' +
    '│          ↕ 読み書き                      │\n' +
    '│  Google スプレッドシート                   │\n' +
    '│  ├ 予約一覧  ├ メニュー  ├ 営業時間     │\n' +
    '│  ├ スタッフ  └ 設定                      │\n' +
    '└─────────────────────────────────────┘',
    40, 90, 640, 200, 14, '#333333', false);
  addText(s2,
    '✅ メニュー選択（Flex Message）\n' +
    '✅ 日付選択（営業日のみ自動表示）\n' +
    '✅ 時間選択（空き枠のみ表示）\n' +
    '✅ 予約確定＋お客様へ確認メッセージ\n' +
    '✅ スプレッドシートに自動記録\n' +
    '✅ 店舗オーナーへLINE通知\n' +
    '✅ 前日リマインド自動送信\n' +
    '✅ 予約確認・キャンセルもLINEで完結',
    40, 310, 640, 180, 14, '#1a1a2e', false);

  // --- スライド3: ステップ1 ---
  var s3 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s3.getBackground().setSolidFill('#FFFFFF');
  addText(s3, 'Step 1: LINE公式アカウント作成', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s3,
    '1. manager.line.biz にアクセス\n\n' +
    '2. 「LINE公式アカウントを作成」をクリック\n\n' +
    '3. アカウント情報を入力\n' +
    '    • アカウント名: デモ理容店\n' +
    '    • 業種（大）: 美容・サロン\n' +
    '    • 業種（小）: 理容室\n\n' +
    '4. 作成完了 → アカウントIDが発行される',
    40, 90, 640, 350, 16, '#333333', false);

  // --- スライド4: ステップ2 ---
  var s4 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s4.getBackground().setSolidFill('#FFFFFF');
  addText(s4, 'Step 2: Messaging API有効化', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s4,
    '1. LINE Official Account Manager\n' +
    '   →「設定」→「Messaging API」\n\n' +
    '2. 「Messaging APIを利用する」をクリック\n\n' +
    '3. プロバイダーを選択（新規作成も可）\n\n' +
    '4. Channel IDとChannel Secretが表示される',
    40, 90, 640, 200, 16, '#333333', false);
  addText(s4, '⚠️ この時点ではまだ「チャネルアクセストークン」は\n発行されていません。次のステップで取得します。', 40, 340, 640, 60, 14, '#CC6600', false);

  // --- スライド5: ステップ3 ---
  var s5 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s5.getBackground().setSolidFill('#FFFFFF');
  addText(s5, 'Step 3: チャネルアクセストークン発行', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s5,
    '1. LINE Developers Console\n' +
    '   （developers.line.biz）にアクセス\n\n' +
    '2. プロバイダー → チャネルを選択\n\n' +
    '3. 「Messaging API設定」タブを開く\n\n' +
    '4. 一番下までスクロール\n\n' +
    '5. 「チャネルアクセストークン（長期）」\n' +
    '   の「発行」をクリック\n\n' +
    '6. 表示されたトークンをコピー',
    40, 90, 640, 350, 16, '#333333', false);

  // --- スライド6: ステップ4 ---
  var s6 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s6.getBackground().setSolidFill('#FFFFFF');
  addText(s6, 'Step 4: GAS＋スプレッドシート構築', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s6,
    '1. sheets.new で新規スプレッドシートを作成\n\n' +
    '2. 「拡張機能」→「Apps Script」を開く\n\n' +
    '3. Code.gs（538行）を貼り付け\n' +
    '    • Webhook受信 → メニュー/日付/時間選択\n' +
    '    • 予約確定 → スプレッドシート記録\n' +
    '    • 前日リマインド自動送信\n\n' +
    '4. Setup.gs を追加し「setupSheets」を実行\n' +
    '    → 5シートが自動作成される\n\n' +
    '5. 「設定」シートにトークンを貼り付け',
    40, 90, 640, 350, 15, '#333333', false);

  // --- スライド7: ステップ5 ---
  var s7 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s7.getBackground().setSolidFill('#FFFFFF');
  addText(s7, 'Step 5: デプロイ＋Webhook設定', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s7,
    '【デプロイ】\n' +
    '1. GASエディタ →「デプロイ」→「新しいデプロイ」\n' +
    '2. 種類: ウェブアプリ\n' +
    '3. アクセスできるユーザー: 「全員」\n' +
    '4. デプロイ → URLをコピー\n\n' +
    '【Webhook設定】\n' +
    '5. LINE Developers → Webhook URLに貼り付け\n' +
    '6. 「Webhookの利用」をオン\n' +
    '7. LINE Official Account Manager\n' +
    '   →「応答メッセージ」をオフ',
    40, 90, 640, 300, 15, '#333333', false);
  addText(s7, '⚠️「Googleアカウントを持つ全員」ではなく\nただの「全員」を選ぶこと（401エラー防止）', 40, 400, 640, 50, 14, '#CC0000', true);

  // --- スライド8: テスト ---
  var s8 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s8.getBackground().setSolidFill('#FFFFFF');
  addText(s8, 'Step 6: 動作テスト', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s8,
    'LINEで公式アカウントを友だち追加して\n以下の流れをテスト：\n\n' +
    '「予約」と送信\n' +
    '  → メニュー選択（Flex Message）\n' +
    '  → 日付選択（営業日のみ）\n' +
    '  → 時間選択（空き枠のみ）\n' +
    '  → 予約確認画面\n' +
    '  → 「この内容で予約する」タップ\n' +
    '  → ✅ 予約完了！\n\n' +
    '「予約確認」→ 予約一覧表示\n' +
    '「予約キャンセル」→ キャンセル完了',
    40, 90, 640, 350, 16, '#333333', false);

  // --- スライド9: トラブルシューティング ---
  var s9 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s9.getBackground().setSolidFill('#FFFFFF');
  addText(s9, 'トラブルシューティング', 30, 20, 660, 50, 28, '#1a1a2e', true);
  addText(s9,
    '❌ 401 Unauthorized\n' +
    '→ デプロイ時「全員」ではなく「Googleアカウントを\n' +
    '  持つ全員」を選んでいる。再デプロイ。\n\n' +
    '❌ 302 Found（検証時）\n' +
    '→ GASの既知動作。実際のメッセージは正常処理\n' +
    '  されるケースが多い。LINEで実テスト。\n\n' +
    '❌ 応答メッセージが返る\n' +
    '→ 応答設定で「応答メッセージ」をオフに。\n\n' +
    '❌ 既読スルー\n' +
    '→ Apps Script「実行数」でエラーログを確認。',
    40, 90, 640, 350, 15, '#333333', false);

  // --- スライド10: まとめ ---
  var s10 = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  s10.getBackground().setSolidFill('#1a1a2e');
  addText(s10, 'まとめ', 30, 30, 660, 50, 28, '#FFFFFF', true);
  addText(s10,
    '📱 LINE公式アカウント\n' +
    '     → 24時間自動予約受付\n\n' +
    '📊 Google スプレッドシート\n' +
    '     → 予約データ管理・メニュー設定\n\n' +
    '⚡ Google Apps Script\n' +
    '     → サーバー費用ゼロで稼働\n\n' +
    '🔔 自動通知＋リマインド\n' +
    '     → 予約忘れ・取りこぼし防止',
    40, 100, 640, 250, 16, '#CCCCFF', false);
  addText(s10, 'GitHub: github.com/Mitsunori-ops/line-reservation-demo', 40, 400, 640, 30, 12, '#8888CC', false);
  addText(s10, 'Created with Claude Code × Google Apps Script', 40, 430, 640, 30, 12, '#666688', false);

  Logger.log('スライド作成完了: ' + presentation.getUrl());
  return presentation.getUrl();
}

function addText(slide, text, left, top, width, height, fontSize, color, bold) {
  var shape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left, top, width, height);
  var tf = shape.getText();
  tf.setText(text);
  var style = tf.getTextStyle();
  style.setFontSize(fontSize);
  style.setForegroundColor(color);
  style.setBold(bold);
  shape.setContentAlignment(SlidesApp.ContentAlignment.TOP);
}
