// ============================================================
// 理容店 LINE予約システム - Google Apps Script
// ============================================================
// 設定シートの「LINE_CHANNEL_ACCESS_TOKEN」に
// LINE Messaging APIのチャネルアクセストークンを貼り付けてください。
// ============================================================

// --- 定数 ---
var SHEET_RESERVATIONS = '予約一覧';
var SHEET_MENU = 'メニュー';
var SHEET_SCHEDULE = '営業時間';
var SHEET_SETTINGS = '設定';
var SHEET_STAFF = 'スタッフ';

// --- エントリーポイント: LINE Webhook ---
function doPost(e) {
  var json = JSON.parse(e.postData.contents);
  var events = json.events;
  for (var i = 0; i < events.length; i++) {
    handleEvent(events[i]);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// --- イベントハンドラ ---
function handleEvent(event) {
  var userId = event.source.userId;
  var replyToken = event.replyToken;

  if (event.type === 'message' && event.message.type === 'text') {
    var text = event.message.text.trim();
    if (text === '予約' || text === '予約する') {
      showMenuSelection(replyToken);
    } else if (text === '予約確認') {
      showUserReservations(replyToken, userId);
    } else if (text === '予約キャンセル') {
      cancelLatestReservation(replyToken, userId);
    } else if (text === 'メニュー') {
      showMenuList(replyToken);
    } else {
      replyText(replyToken, 'ご利用ありがとうございます。\n\n' +
        '■ 予約する → 「予約」\n' +
        '■ 予約確認 → 「予約確認」\n' +
        '■ 予約取消 → 「予約キャンセル」\n' +
        '■ メニュー一覧 → 「メニュー」\n\n' +
        'と送信してください。');
    }
  } else if (event.type === 'postback') {
    handlePostback(event, replyToken, userId);
  }
}

// --- Postbackハンドラ（ボタン操作の処理）---
function handlePostback(event, replyToken, userId) {
  var data = parsePostbackData(event.postback.data);
  var action = data.action;

  if (action === 'select_menu') {
    showDateSelection(replyToken, data.menuId);
  } else if (action === 'select_date') {
    showTimeSelection(replyToken, data.menuId, data.date);
  } else if (action === 'select_time') {
    confirmReservation(replyToken, userId, data.menuId, data.date, data.time);
  } else if (action === 'confirm_reservation') {
    executeReservation(replyToken, userId, data.menuId, data.date, data.time);
  }
}

// --- メニュー選択 ---
function showMenuSelection(replyToken) {
  var menus = getMenuList();
  var actions = [];
  for (var i = 0; i < menus.length && i < 13; i++) {
    actions.push({
      type: 'action',
      action: {
        type: 'postback',
        label: menus[i].name + '（' + menus[i].duration + '分）',
        data: 'action=select_menu&menuId=' + menus[i].id
      }
    });
  }

  var flexMessage = {
    type: 'flex',
    altText: 'メニューを選択してください',
    contents: {
      type: 'bubble',
      header: {
        type: 'box', layout: 'vertical',
        contents: [{ type: 'text', text: 'メニューを選択', weight: 'bold', size: 'lg' }]
      },
      body: {
        type: 'box', layout: 'vertical', spacing: 'sm',
        contents: menus.map(function(m) {
          return {
            type: 'button', style: 'primary', color: '#4A90D9',
            margin: 'sm',
            action: {
              type: 'postback',
              label: m.name + ' ¥' + m.price.toLocaleString(),
              data: 'action=select_menu&menuId=' + m.id
            }
          };
        })
      }
    }
  };
  replyMessage(replyToken, [flexMessage]);
}

// --- 日付選択（7日分）---
function showDateSelection(replyToken, menuId) {
  var today = new Date();
  var schedule = getSchedule();
  var buttons = [];

  for (var d = 1; d <= 14 && buttons.length < 7; d++) {
    var target = new Date(today.getTime() + d * 86400000);
    var dow = target.getDay();
    var dowNames = ['日', '月', '火', '水', '木', '金', '土'];
    if (!schedule[dow] || !schedule[dow].open) continue;

    var dateStr = Utilities.formatDate(target, 'Asia/Tokyo', 'yyyy-MM-dd');
    var label = Utilities.formatDate(target, 'Asia/Tokyo', 'M/d') + '（' + dowNames[dow] + '）';
    buttons.push({
      type: 'button', style: 'secondary', margin: 'sm',
      action: {
        type: 'postback', label: label,
        data: 'action=select_date&menuId=' + menuId + '&date=' + dateStr
      }
    });
  }

  var flex = {
    type: 'flex', altText: '日付を選択してください',
    contents: {
      type: 'bubble',
      header: {
        type: 'box', layout: 'vertical',
        contents: [{ type: 'text', text: '日付を選択', weight: 'bold', size: 'lg' }]
      },
      body: { type: 'box', layout: 'vertical', spacing: 'sm', contents: buttons }
    }
  };
  replyMessage(replyToken, [flex]);
}

// --- 時間帯選択 ---
function showTimeSelection(replyToken, menuId, dateStr) {
  var date = new Date(dateStr + 'T00:00:00+09:00');
  var dow = date.getDay();
  var schedule = getSchedule();
  var daySchedule = schedule[dow];
  if (!daySchedule || !daySchedule.open) {
    replyText(replyToken, 'この日は定休日です。');
    return;
  }

  var menu = getMenuById(menuId);
  var slotMinutes = menu ? menu.duration : 30;
  var startHour = daySchedule.startHour;
  var endHour = daySchedule.endHour;
  var existingReservations = getReservationsByDate(dateStr);

  var buttons = [];
  for (var h = startHour; h < endHour; h++) {
    for (var m = 0; m < 60; m += 30) {
      var timeStr = ('0' + h).slice(-2) + ':' + ('0' + m).slice(-2);
      var slotEnd = addMinutes(timeStr, slotMinutes);
      var endTotal = parseInt(slotEnd.split(':')[0]) * 60 + parseInt(slotEnd.split(':')[1]);
      if (endTotal > endHour * 60) continue;

      if (!isSlotAvailable(existingReservations, timeStr, slotMinutes)) continue;

      buttons.push({
        type: 'button', style: 'secondary', margin: 'sm',
        action: {
          type: 'postback', label: timeStr + '〜' + slotEnd,
          data: 'action=select_time&menuId=' + menuId + '&date=' + dateStr + '&time=' + timeStr
        }
      });
    }
  }

  if (buttons.length === 0) {
    replyText(replyToken, 'この日は空きがありません。別の日をお選びください。');
    return;
  }

  // 10件ずつに分割（Flex Messageの制限）
  var chunks = [];
  for (var i = 0; i < buttons.length; i += 10) {
    chunks.push(buttons.slice(i, i + 10));
  }

  var bubbles = chunks.map(function(chunk, idx) {
    return {
      type: 'bubble',
      header: idx === 0 ? {
        type: 'box', layout: 'vertical',
        contents: [{ type: 'text', text: dateStr + ' 空き時間', weight: 'bold', size: 'lg' }]
      } : undefined,
      body: { type: 'box', layout: 'vertical', spacing: 'sm', contents: chunk }
    };
  });

  var flex = {
    type: 'flex', altText: '時間を選択してください',
    contents: bubbles.length === 1 ? bubbles[0] : { type: 'carousel', contents: bubbles }
  };
  replyMessage(replyToken, [flex]);
}

// --- 予約確認画面 ---
function confirmReservation(replyToken, userId, menuId, dateStr, timeStr) {
  var menu = getMenuById(menuId);
  var menuName = menu ? menu.name : '不明';
  var price = menu ? '¥' + menu.price.toLocaleString() : '';
  var duration = menu ? menu.duration + '分' : '';

  var flex = {
    type: 'flex', altText: '予約内容を確認してください',
    contents: {
      type: 'bubble',
      header: {
        type: 'box', layout: 'vertical',
        contents: [{ type: 'text', text: '予約内容の確認', weight: 'bold', size: 'lg' }]
      },
      body: {
        type: 'box', layout: 'vertical', spacing: 'md',
        contents: [
          { type: 'text', text: '■ メニュー: ' + menuName, size: 'md' },
          { type: 'text', text: '■ 料金: ' + price, size: 'md' },
          { type: 'text', text: '■ 所要時間: ' + duration, size: 'md' },
          { type: 'text', text: '■ 日付: ' + dateStr, size: 'md' },
          { type: 'text', text: '■ 時間: ' + timeStr + '〜', size: 'md' },
          { type: 'separator', margin: 'lg' },
          {
            type: 'button', style: 'primary', color: '#2ECC71', margin: 'lg',
            action: {
              type: 'postback', label: 'この内容で予約する',
              data: 'action=confirm_reservation&menuId=' + menuId +
                '&date=' + dateStr + '&time=' + timeStr
            }
          }
        ]
      }
    }
  };
  replyMessage(replyToken, [flex]);
}

// --- 予約実行 ---
function executeReservation(replyToken, userId, menuId, dateStr, timeStr) {
  var menu = getMenuById(menuId);
  if (!menu) { replyText(replyToken, 'エラー: メニューが見つかりません。'); return; }

  if (!isSlotAvailable(getReservationsByDate(dateStr), timeStr, menu.duration)) {
    replyText(replyToken, 'この時間帯はすでに予約が入りました。\n別の時間をお選びください。');
    return;
  }

  var endTime = addMinutes(timeStr, menu.duration);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_RESERVATIONS);
  var reservationId = 'R' + Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMddHHmmss');

  sheet.appendRow([
    reservationId,
    dateStr,
    timeStr,
    endTime,
    menu.name,
    menu.price,
    userId,
    getUserDisplayName(userId),
    '確定',
    new Date()
  ]);

  replyText(replyToken,
    '✅ ご予約を承りました！\n\n' +
    '予約番号: ' + reservationId + '\n' +
    'メニュー: ' + menu.name + '\n' +
    '日時: ' + dateStr + ' ' + timeStr + '〜' + endTime + '\n' +
    '料金: ¥' + menu.price.toLocaleString() + '\n\n' +
    'キャンセルは「予約キャンセル」と送信してください。\n' +
    'ご来店をお待ちしております！'
  );

  notifyShop(reservationId, menu.name, dateStr, timeStr, endTime, getUserDisplayName(userId));
}

// --- 予約確認 ---
function showUserReservations(replyToken, userId) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_RESERVATIONS);
  var data = sheet.getDataRange().getValues();
  var today = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd');
  var found = [];

  for (var i = 1; i < data.length; i++) {
    if (data[i][6] === userId && data[i][8] === '確定' && data[i][1] >= today) {
      found.push({
        id: data[i][0], date: data[i][1], start: data[i][2],
        end: data[i][3], menu: data[i][4], price: data[i][5]
      });
    }
  }

  if (found.length === 0) {
    replyText(replyToken, '現在、有効な予約はありません。');
    return;
  }

  var msg = '📋 ご予約一覧\n\n';
  found.forEach(function(r) {
    msg += '予約番号: ' + r.id + '\n';
    msg += r.date + ' ' + r.start + '〜' + r.end + '\n';
    msg += r.menu + ' ¥' + r.price.toLocaleString() + '\n\n';
  });
  replyText(replyToken, msg);
}

// --- 予約キャンセル ---
function cancelLatestReservation(replyToken, userId) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_RESERVATIONS);
  var data = sheet.getDataRange().getValues();
  var today = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd');
  var latestRow = -1;

  for (var i = 1; i < data.length; i++) {
    if (data[i][6] === userId && data[i][8] === '確定' && data[i][1] >= today) {
      latestRow = i + 1;
    }
  }

  if (latestRow === -1) {
    replyText(replyToken, 'キャンセルできる予約がありません。');
    return;
  }

  sheet.getRange(latestRow, 9).setValue('キャンセル');
  var row = sheet.getRange(latestRow, 1, 1, 10).getValues()[0];
  replyText(replyToken,
    '❌ 予約をキャンセルしました。\n\n' +
    '予約番号: ' + row[0] + '\n' +
    row[1] + ' ' + row[2] + '〜' + row[3] + '\n' +
    row[4] + '\n\n' +
    'またのご予約をお待ちしております。'
  );
}

// --- メニュー一覧表示 ---
function showMenuList(replyToken) {
  var menus = getMenuList();
  var msg = '💈 メニュー一覧\n\n';
  menus.forEach(function(m) {
    msg += '■ ' + m.name + '\n';
    msg += '  料金: ¥' + m.price.toLocaleString() + '\n';
    msg += '  所要時間: ' + m.duration + '分\n\n';
  });
  msg += '予約するには「予約」と送信してください。';
  replyText(replyToken, msg);
}

// --- 店舗への通知 ---
function notifyShop(reservationId, menuName, dateStr, timeStr, endTime, displayName) {
  var token = getSetting('SHOP_NOTIFY_USER_ID');
  if (!token) return;
  pushMessage(token,
    '🔔 新規予約が入りました\n\n' +
    '予約番号: ' + reservationId + '\n' +
    'お客様: ' + displayName + '\n' +
    'メニュー: ' + menuName + '\n' +
    '日時: ' + dateStr + ' ' + timeStr + '〜' + endTime
  );
}

// --- 前日リマインド（トリガーで毎日実行）---
function sendReminders() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_RESERVATIONS);
  var data = sheet.getDataRange().getValues();
  var tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  var tomorrowStr = Utilities.formatDate(tomorrow, 'Asia/Tokyo', 'yyyy-MM-dd');

  for (var i = 1; i < data.length; i++) {
    if (data[i][1] === tomorrowStr && data[i][8] === '確定') {
      var userId = data[i][6];
      pushMessage(userId,
        '⏰ 明日のご予約リマインド\n\n' +
        '予約番号: ' + data[i][0] + '\n' +
        'メニュー: ' + data[i][4] + '\n' +
        '日時: ' + data[i][1] + ' ' + data[i][2] + '〜' + data[i][3] + '\n\n' +
        'ご来店をお待ちしております！'
      );
    }
  }
}

// ============================================================
// ヘルパー関数
// ============================================================

function getMenuList() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_MENU);
  var data = sheet.getDataRange().getValues();
  var menus = [];
  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      menus.push({ id: String(data[i][0]), name: data[i][1], price: data[i][2], duration: data[i][3] });
    }
  }
  return menus;
}

function getMenuById(menuId) {
  var menus = getMenuList();
  for (var i = 0; i < menus.length; i++) {
    if (menus[i].id === menuId) return menus[i];
  }
  return null;
}

function getSchedule() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_SCHEDULE);
  var data = sheet.getDataRange().getValues();
  var schedule = {};
  for (var i = 1; i < data.length; i++) {
    schedule[data[i][0]] = {
      open: data[i][1] === true || data[i][1] === 'TRUE' || data[i][1] === '営業',
      startHour: data[i][2],
      endHour: data[i][3]
    };
  }
  return schedule;
}

function getReservationsByDate(dateStr) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_RESERVATIONS);
  var data = sheet.getDataRange().getValues();
  var reservations = [];
  for (var i = 1; i < data.length; i++) {
    if (data[i][1] === dateStr && data[i][8] === '確定') {
      reservations.push({ start: data[i][2], end: data[i][3] });
    }
  }
  return reservations;
}

function isSlotAvailable(reservations, timeStr, durationMinutes) {
  var slotStart = timeToMinutes(timeStr);
  var slotEnd = slotStart + durationMinutes;
  for (var i = 0; i < reservations.length; i++) {
    var rStart = timeToMinutes(reservations[i].start);
    var rEnd = timeToMinutes(reservations[i].end);
    if (slotStart < rEnd && slotEnd > rStart) return false;
  }
  return true;
}

function timeToMinutes(timeStr) {
  var parts = String(timeStr).split(':');
  return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}

function addMinutes(timeStr, minutes) {
  var total = timeToMinutes(timeStr) + minutes;
  var h = Math.floor(total / 60);
  var m = total % 60;
  return ('0' + h).slice(-2) + ':' + ('0' + m).slice(-2);
}

function getSetting(key) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_SETTINGS);
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === key) return data[i][1];
  }
  return '';
}

function getAccessToken() {
  return getSetting('LINE_CHANNEL_ACCESS_TOKEN');
}

function getUserDisplayName(userId) {
  try {
    var url = 'https://api.line.me/v2/bot/profile/' + userId;
    var res = UrlFetchApp.fetch(url, {
      headers: { 'Authorization': 'Bearer ' + getAccessToken() }
    });
    return JSON.parse(res.getContentText()).displayName;
  } catch (e) {
    return 'ゲスト';
  }
}

// --- LINE API ---
function replyText(replyToken, text) {
  replyMessage(replyToken, [{ type: 'text', text: text }]);
}

function replyMessage(replyToken, messages) {
  UrlFetchApp.fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'Authorization': 'Bearer ' + getAccessToken() },
    payload: JSON.stringify({ replyToken: replyToken, messages: messages })
  });
}

function pushMessage(userId, text) {
  UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push', {
    method: 'post',
    contentType: 'application/json',
    headers: { 'Authorization': 'Bearer ' + getAccessToken() },
    payload: JSON.stringify({ to: userId, messages: [{ type: 'text', text: text }] })
  });
}

function parsePostbackData(dataStr) {
  var result = {};
  dataStr.split('&').forEach(function(pair) {
    var kv = pair.split('=');
    result[kv[0]] = decodeURIComponent(kv[1]);
  });
  return result;
}
