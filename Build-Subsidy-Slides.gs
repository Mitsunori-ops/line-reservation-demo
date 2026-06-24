// ============================================================
// AI・DX補助金 申請ガイド スライド自動生成
// モデルケース：個人経営理容店（スタッフ1名＝社長自身）
// GASエディタで createSubsidySlides() を実行してください
// ============================================================

function createSubsidySlides() {
  var presentation = SlidesApp.create('AI・DX補助金 申請完全ガイド｜個人経営理容店向け');
  presentation.getSlides()[0].remove();

  // --- 色定義 ---
  var NAVY = '#1a1a2e';
  var WHITE = '#FFFFFF';
  var ACCENT = '#2ECC71';
  var WARN = '#E74C3C';
  var LIGHT = '#ECF0F1';
  var BLUE = '#3498DB';
  var GRAY = '#7F8C8D';

  // ========== スライド1: 表紙 ==========
  var s = addSlide(presentation, NAVY);
  addText(s, '💈 個人経営理容店のための\nAI・DX補助金 申請完全ガイド', 40, 80, 640, 180, 32, WHITE, true);
  addText(s, 'スタッフ1名（社長自身）でも申請できる！\n最大450万円の補助金で予約システム・業務自動化を導入', 40, 280, 640, 80, 16, '#8888CC', false);
  addText(s, '2026年度版 ｜ モデルケース：個人経営理容店', 40, 400, 640, 30, 14, GRAY, false);

  // ========== スライド2: 使える補助金は2つ ==========
  s = addSlide(presentation, WHITE);
  addText(s, '使える補助金は主に2つ', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '① デジタル化・AI導入補助金（旧IT導入補助金）\n' +
    '  → LINE予約システム、会計ソフト、POSレジなど\n' +
    '  → 最大450万円（補助率1/2〜2/3）\n' +
    '  → 年7〜8回の公募（随時申請可能）\n\n' +
    '② 小規模事業者持続化補助金\n' +
    '  → HP作成、チラシ、広告、設備導入など幅広い\n' +
    '  → 最大50万円（特例で最大250万円）\n' +
    '  → 年2〜3回の公募',
    40, 90, 640, 250, 15, '#333333', false);
  addText(s, '💡 理容店のLINE予約システム導入なら①がおすすめ\n両方の併用も可能（ただし同一経費の二重申請は不可）', 40, 370, 640, 60, 14, BLUE, true);

  // ========== スライド3: あなたは申請できる？ ==========
  s = addSlide(presentation, WHITE);
  addText(s, '個人経営理容店は申請できる？', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '✅ 個人事業主 → 申請可能\n\n' +
    '✅ スタッフ1名（社長のみ）→ 従業員0名扱いで対象内\n' +
    '    （サービス業：従業員20名以下が条件）\n\n' +
    '✅ 開業1年以上 → 確定申告書の提出が必要\n\n' +
    '✅ 理容店 →「サービス業」に分類され対象業種',
    40, 90, 640, 220, 16, '#333333', false);
  addText(s, '⚠️ 開業1年未満の場合は申請不可。\n確定申告をまだ1回もしていない場合は対象外です。', 40, 350, 640, 60, 14, WARN, false);

  // ========== スライド4: 何にいくら使える？ ==========
  s = addSlide(presentation, WHITE);
  addText(s, '何にいくら使える？（デジタル化・AI導入補助金）', 30, 20, 660, 50, 24, NAVY, true);
  addText(s,
    '【通常枠】\n' +
    '  補助額: 50万〜150万円未満\n' +
    '  補助率: 1/2〜2/3\n' +
    '  対象: ソフトウェア、クラウドサービス利用料\n\n' +
    '【インボイス対応類型】\n' +
    '  ソフトウェア: 最大350万円（補助率1/2〜4/5）\n' +
    '  PC・タブレット: 最大10万円\n' +
    '  レジ・券売機: 最大20万円\n\n' +
    '【モデルケース：理容店LINE予約システム】\n' +
    '  システム開発費: 30万円 → 補助金: 15〜20万円\n' +
    '  実質負担: 10〜15万円',
    40, 80, 640, 360, 14, '#333333', false);

  // ========== スライド5: 申請前に準備するもの ==========
  s = addSlide(presentation, WHITE);
  addText(s, '申請前に準備するもの（2〜3週間）', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '① GビズIDプライム（電子申請に必須）\n' +
    '  • gBizID（https://gbiz-id.go.jp）で申請\n' +
    '  • 発行まで約2週間\n' +
    '  • 印鑑証明書が必要\n\n' +
    '② SECURITY ACTION宣言\n' +
    '  • IPA（情報処理推進機構）のサイトで宣言\n' +
    '  • ★一つ星でOK（自己宣言のみ、審査なし）\n' +
    '  • 発行まで約2〜3日\n\n' +
    '③ 必要書類の準備\n' +
    '  • 身分証明書（運転免許証 or 住民票）\n' +
    '  • 所得税の納税証明書（税務署で取得）\n' +
    '  • 確定申告書の控え（直近分）',
    40, 80, 640, 360, 14, '#333333', false);

  // ========== スライド6: 申請の流れ ==========
  s = addSlide(presentation, WHITE);
  addText(s, '申請から補助金受領までの全体フロー', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '  STEP 1  GビズID取得＋SECURITY ACTION宣言\n' +
    '  　　　　　　　↓（約2〜3週間）\n' +
    '  STEP 2  IT導入支援事業者・ITツールを選定\n' +
    '  　　　　　　　↓（1〜2週間）\n' +
    '  STEP 3  交付申請（電子申請）\n' +
    '  　　　　　　　↓（約1ヶ月）\n' +
    '  STEP 4  交付決定通知\n' +
    '  　　　　　　　↓\n' +
    '  STEP 5  ITツール導入＋費用を先払い\n' +
    '  　　　　　　　↓\n' +
    '  STEP 6  事業実績報告を提出\n' +
    '  　　　　　　　↓（1〜3ヶ月）\n' +
    '  STEP 7  補助金振込！',
    40, 80, 640, 360, 14, '#333333', false);

  // ========== スライド7: スケジュール ==========
  s = addSlide(presentation, WHITE);
  addText(s, '2026年度 公募スケジュール', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '【デジタル化・AI導入補助金】\n' +
    '  第1次: 締切 5/12 → 交付決定 6/18\n' +
    '  第2次: 締切 6/23 → 交付決定 7/30\n' +
    '  第3次: 締切 7/28 → 交付決定 9/3\n' +
    '  第4次: 締切 8/25 → 交付決定 10/1\n' +
    '  第5次以降: 随時公表（年7〜8回の見込み）\n\n' +
    '【小規模事業者持続化補助金】\n' +
    '  第19回: 締切 4/30 → 採択 7月頃\n' +
    '  第20回以降: 令和7年度補正予算で公表予定',
    40, 80, 640, 280, 14, '#333333', false);
  addText(s, '💡 今から準備すれば第3次（7/28締切）に間に合います', 40, 390, 640, 40, 15, ACCENT, true);

  // ========== スライド8: 申請のコツ ==========
  s = addSlide(presentation, WHITE);
  addText(s, '採択されるためのコツ', 30, 20, 660, 50, 28, NAVY, true);
  addText(s,
    '① 経営課題を明確に書く\n' +
    '  ×「ITで効率化したい」\n' +
    '  ○「電話予約の取りこぼしが月5件あり、\n' +
    '     年間約30万円の機会損失が発生している」\n\n' +
    '② 導入効果を数字で示す\n' +
    '  ×「便利になる」\n' +
    '  ○「予約対応時間を月10時間→1時間に削減し、\n' +
    '     その時間で施術1日2名増が見込める」\n\n' +
    '③ IT導入支援事業者と連携する\n' +
    '  • 申請書の作成サポートを受けられる\n' +
    '  • 事業者側も採択実績を作りたいので協力的\n\n' +
    '④ 早めの公募回で申請する\n' +
    '  • 予算上限に達した枠から終了する',
    40, 80, 640, 370, 14, '#333333', false);

  // ========== スライド9: 注意点 ==========
  s = addSlide(presentation, WHITE);
  addText(s, '注意すべきポイント', 30, 20, 660, 50, 28, WARN, true);
  addText(s,
    '❌ 交付決定前に購入・契約してはダメ\n' +
    '  → 交付決定通知を受けてから発注・契約すること\n' +
    '  → 先に買うと補助金の対象外になる\n\n' +
    '❌ 費用は先払い（立て替え）\n' +
    '  → 補助金は後から振り込まれる\n' +
    '  → 支払い資金の確保が必要\n\n' +
    '❌ 実績報告を忘れない\n' +
    '  → 導入後に実績報告書の提出が必須\n' +
    '  → 提出しないと補助金がもらえない\n\n' +
    '❌ 5年間の事業報告義務\n' +
    '  → 一部の枠では導入後5年間、\n' +
    '    年1回の事業報告が必要',
    40, 80, 640, 360, 14, '#333333', false);

  // ========== スライド10: タイムライン ==========
  s = addSlide(presentation, LIGHT);
  addText(s, 'モデルケース：理容店のリアルなタイムライン', 30, 20, 660, 50, 24, NAVY, true);
  addText(s,
    '【2026年7月〜】準備開始\n' +
    '  • GビズID申請、SECURITY ACTION宣言\n' +
    '  • IT導入支援事業者と打ち合わせ\n\n' +
    '【2026年7月下旬】第3次に交付申請\n' +
    '  • 経営計画＋導入計画を電子申請\n\n' +
    '【2026年9月上旬】交付決定！\n' +
    '  • ここで初めて契約・発注OK\n\n' +
    '【2026年9月〜10月】システム導入\n' +
    '  • LINE予約システム構築・テスト・運用開始\n\n' +
    '【2026年11月】事業実績報告\n' +
    '  • 導入結果を報告書にまとめて提出\n\n' +
    '【2027年1月頃】補助金振込 💰\n' +
    '  • 申請から約6ヶ月で入金',
    40, 80, 640, 380, 13, '#333333', false);

  // ========== スライド11: 費用シミュレーション ==========
  s = addSlide(presentation, WHITE);
  addText(s, '費用シミュレーション（理容店モデルケース）', 30, 20, 660, 50, 24, NAVY, true);
  addText(s,
    '【導入するもの】\n' +
    '  LINE予約システム: 25万円\n' +
    '  会計ソフト（1年分）: 3万円\n' +
    '  タブレット端末: 8万円\n' +
    '  合計: 36万円\n\n' +
    '【補助金（通常枠・補助率2/3の場合）】\n' +
    '  補助額: 24万円\n\n' +
    '【実質負担額】\n' +
    '  36万円 − 24万円 = 12万円\n\n' +
    '  → 月1万円の分割と考えれば、\n' +
    '    月2名の新規予約獲得で元が取れる計算',
    40, 80, 640, 360, 15, '#333333', false);

  // ========== スライド12: まとめ ==========
  s = addSlide(presentation, NAVY);
  addText(s, 'まとめ', 30, 30, 660, 50, 28, WHITE, true);
  addText(s,
    '✅ 個人経営・スタッフ1名でも申請可能\n\n' +
    '✅ LINE予約システムは補助金の対象\n\n' +
    '✅ 実質負担額は導入費用の1/3程度\n\n' +
    '✅ 今から準備すれば7月の公募に間に合う\n\n' +
    '✅ 申請から入金まで約6ヶ月',
    40, 100, 640, 220, 16, '#CCCCFF', false);
  addText(s,
    '📞 まずはGビズIDの取得から始めましょう\n' +
    '    https://gbiz-id.go.jp',
    40, 360, 640, 50, 14, ACCENT, false);
  addText(s, '参考: デジタル化・AI導入補助金公式 https://it-shien.smrj.go.jp/', 40, 430, 640, 30, 11, GRAY, false);

  Logger.log('スライド作成完了: ' + presentation.getUrl());
  return presentation.getUrl();
}

function addSlide(presentation, bgColor) {
  var slide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
  slide.getBackground().setSolidFill(bgColor);
  return slide;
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
