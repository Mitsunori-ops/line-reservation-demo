// ============================================================
// X投稿文10本をスプレッドシートに自動追加
// GASエディタで addNewXPosts() を実行してください
// ============================================================

function addNewXPosts() {
  var ss = SpreadsheetApp.openById('1awdq3oX7aZ30n4HXUcCBYUjjbibZQBZ_LvyOEolXUgU');
  var sheet = ss.getSheetByName('x_posts');

  var posts = [
    {
      content: '自作が見えなくなった時に、AIへ\n「この小説、面白いですか？」\nと聞くのは便利そうで危ない。\nその瞬間、作品の核ではなく、AIが説明しやすい平均値に判断を預けやすいからです。\nAIを"採点者"ではなく"分解役"にする記事を書きました。',
      hashtags: '#創作論 #AI活用',
      type: 'クリック率重視'
    },
    {
      content: '「これ、本当に面白いのか？」\n書いている人ほど、ある日突然わからなくなる。\n怖いのは、作品が弱いことじゃない。\n自分の作品を信じられなくなることです。\nその時にAIをどう使うかを、かなり実用寄りにまとめました。',
      hashtags: '#小説執筆 #創作の悩み',
      type: 'クリック率重視'
    },
    {
      content: 'AIに小説を採点させる前に、やるべきことがある。\n先に\n・何を書きたいのか\n・何を残したいのか\n・何が失われそうなのか\nを言語化すること。\n自作を信じられなくなった時の見直し手順を記事にしました。',
      hashtags: '#ChatGPT活用 #物書き',
      type: 'クリック率重視'
    },
    {
      content: '自作が見えなくなった時に必要なのは、慰めじゃない。\n自分の作品を、もう一度"構造として"見られる補助線です。\nAIは「面白い／つまらない」を決める相手じゃない。\n面白さがどこで生まれているかを分解する相手です。',
      hashtags: '#創作論 #文章力',
      type: 'クリック率重視'
    },
    {
      content: '「面白いですか？」\n「何点ですか？」\n「売れますか？」\nこの聞き方をすると、自作の主導権が一気に危うくなる。\nAIは審査員じゃなく、仮説とのズレを見る検証相手として使った方が強い。\nそのやり方をまとめました。',
      hashtags: '#AI活用 #小説書きさんと繋がりたい',
      type: 'クリック率重視'
    },
    {
      content: '他人の作品なら、\n「ここが上手い」\n「ここで感情が動く」\nと分かるのに、自作になると急に見えなくなる。\nそれは面白さが消えたんじゃなく、近づきすぎて見えなくなっているだけかもしれない。\nその補助線としてAIを使う記事です。',
      hashtags: '#創作の悩み #Web小説',
      type: 'クリック率重視'
    },
    {
      content: '自作が見えなくなると、才能がない気がしてくる。\n時間を無駄にした気がしてくる。\n感性そのものが壊れた気さえしてくる。\nでも、そこで必要なのは採点ではなく、面白さを分解する言葉です。\n記事にしました。',
      hashtags: '#小説執筆 #創作論',
      type: 'クリック率重視'
    },
    {
      content: '面白さは感覚だけじゃない。\n・何を期待させているか\n・何が失われそうか\n・どこで感情が傾くか\nまで分けて見られる。\n自作を信じられなくなった時、AIにその分解を手伝わせる方法を書きました。',
      hashtags: '#ChatGPT活用 #文章力',
      type: 'クリック率重視'
    },
    {
      content: '自作が分からなくなった時に怖いのは、面白くないことそのものじゃない。\n見えなくなったまま、AIの"分かりやすい答え"に自分の判断軸を預けてしまうことです。\nAIを採点者ではなく分解役にする記事を書きました。',
      hashtags: '#AI活用 #物書き',
      type: 'クリック率重視'
    },
    {
      content: '「自作が面白いか分からない」\nこの悩みに対して、AIを使って\n・仮説を立てる\n・面白さのズレを見る\n・回答を採用/保留/破棄に分ける\nという手順に落とした記事を書きました。\n感想ではなく、繰り返し使える見直し法です。',
      hashtags: '#創作論 #プロンプト',
      type: 'クリック率重視'
    }
  ];

  // スケジュール: 明日から1日2本（9:00 / 18:00）
  var startDate = new Date();
  startDate.setDate(startDate.getDate() + 1);
  startDate.setHours(9, 0, 0, 0);

  var lastRow = sheet.getLastRow();
  var lastId = 0;
  if (lastRow >= 13) {
    var ids = sheet.getRange(13, 1, lastRow - 12, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (ids[i][0] && Number(ids[i][0]) > lastId) lastId = Number(ids[i][0]);
    }
  }

  var scheduleDate = new Date(startDate);
  var rows = [];

  for (var i = 0; i < posts.length; i++) {
    var postTime = new Date(scheduleDate);
    if (i % 2 === 0) {
      postTime.setHours(9, 0, 0, 0);
    } else {
      postTime.setHours(18, 0, 0, 0);
      scheduleDate.setDate(scheduleDate.getDate() + 1);
    }

    var timeStr = Utilities.formatDate(postTime, 'Asia/Tokyo', 'yyyy-MM-dd HH:mm');

    rows.push([
      lastId + i + 1,
      timeStr,
      posts[i].content,
      posts[i].hashtags,
      posts[i].type,
      'pending'
    ]);
  }

  var insertRow = lastRow + 1;
  sheet.getRange(insertRow, 1, rows.length, 6).setValues(rows);

  SpreadsheetApp.getUi().alert(
    posts.length + '本の投稿を追加しました！\n\n' +
    '期間: ' + rows[0][1] + ' 〜 ' + rows[rows.length - 1][1] + '\n' +
    'スケジュール: 1日2本（9:00 / 18:00）'
  );
}
