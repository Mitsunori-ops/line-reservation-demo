// ============================================================
// 初期セットアップ — スプレッドシートにシート＋初期データを作成
// GASエディタで setupSheets() を1回だけ実行してください
// ============================================================

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // --- 設定シート ---
  var settings = getOrCreateSheet(ss, '設定');
  settings.clear();
  settings.getRange('A1:B1').setValues([['設定項目', '値']]);
  settings.getRange('A2:B5').setValues([
    ['LINE_CHANNEL_ACCESS_TOKEN', '（ここにトークンを貼り付け）'],
    ['SHOP_NOTIFY_USER_ID', '（店舗オーナーのLINE userId）'],
    ['SHOP_NAME', 'デモ理容店'],
    ['SLOT_INTERVAL_MINUTES', '30']
  ]);
  settings.setColumnWidth(1, 250);
  settings.setColumnWidth(2, 400);
  formatHeader(settings, 'A1:B1');

  // --- メニューシート ---
  var menu = getOrCreateSheet(ss, 'メニュー');
  menu.clear();
  menu.getRange('A1:D1').setValues([['メニューID', 'メニュー名', '料金（税込）', '所要時間（分）']]);
  menu.getRange('A2:D8').setValues([
    ['M01', 'カット', 4400, 30],
    ['M02', 'カット＋シェービング', 5500, 45],
    ['M03', 'シェービング（顔そり）', 2200, 20],
    ['M04', 'シャンプー＋ブロー', 1650, 20],
    ['M05', 'ヘッドスパ', 3300, 30],
    ['M06', 'カラーリング', 6600, 60],
    ['M07', 'パーマ', 7700, 90]
  ]);
  menu.setColumnWidths(1, 4, 180);
  formatHeader(menu, 'A1:D1');

  // --- 営業時間シート ---
  var schedule = getOrCreateSheet(ss, '営業時間');
  schedule.clear();
  schedule.getRange('A1:D1').setValues([['曜日（0=日〜6=土）', '営業', '開始時間', '終了時間']]);
  schedule.getRange('A2:D8').setValues([
    [0, '定休', '', ''],
    [1, '営業', 9, 19],
    [2, '営業', 9, 19],
    [3, '営業', 9, 19],
    [4, '営業', 9, 19],
    [5, '営業', 9, 19],
    [6, '営業', 9, 17]
  ]);
  schedule.setColumnWidths(1, 4, 180);
  formatHeader(schedule, 'A1:D1');

  // --- スタッフシート ---
  var staff = getOrCreateSheet(ss, 'スタッフ');
  staff.clear();
  staff.getRange('A1:C1').setValues([['スタッフID', '氏名', '対応メニュー']]);
  staff.getRange('A2:C3').setValues([
    ['S01', '山田 太郎', '全メニュー'],
    ['S02', '鈴木 花子', 'カット, シャンプー＋ブロー, ヘッドスパ']
  ]);
  staff.setColumnWidths(1, 3, 200);
  formatHeader(staff, 'A1:C1');

  // --- 予約一覧シート ---
  var reservations = getOrCreateSheet(ss, '予約一覧');
  reservations.clear();
  reservations.getRange('A1:J1').setValues([[
    '予約番号', '日付', '開始時間', '終了時間', 'メニュー',
    '料金', 'LINE userId', 'お客様名', 'ステータス', '予約日時'
  ]]);
  reservations.setColumnWidths(1, 10, 130);
  formatHeader(reservations, 'A1:J1');

  // --- リマインドトリガーの設定 ---
  deleteExistingTriggers('sendReminders');
  ScriptApp.newTrigger('sendReminders')
    .timeBased()
    .everyDays(1)
    .atHour(18)
    .create();

  SpreadsheetApp.getUi().alert(
    'セットアップ完了！\n\n' +
    '1. 「設定」シートにLINEのチャネルアクセストークンを貼り付けてください\n' +
    '2. GASエディタで「デプロイ」→「新しいデプロイ」→「ウェブアプリ」を選択\n' +
    '3. 「アクセスできるユーザー」を「全員」に設定してデプロイ\n' +
    '4. 表示されたURLをLINE DevelopersのWebhook URLに設定'
  );
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  return sheet;
}

function formatHeader(sheet, range) {
  sheet.getRange(range)
    .setBackground('#2C3E50')
    .setFontColor('#FFFFFF')
    .setFontWeight('bold');
  sheet.setFrozenRows(1);
}

function deleteExistingTriggers(funcName) {
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === funcName) {
      ScriptApp.deleteTrigger(trigger);
    }
  });
}
