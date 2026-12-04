/*
 * つばめ学習舎 時期の定義（トップの写真区画と、募集の詳細ページの最初の区画が共通で使う）
 *
 * ranges は [開始, 終了] を 月*100+日 で書く（例: 12/26 = 1226）。年またぎは範囲を2つに分ける。
 *   snow    12/1〜12/25  雪と雪だるま
 *   newyear 12/26〜1/10  年末年始
 *   exam    1/11〜3/15   受験期
 *   sakura  3/16〜4/30   桜
 *   none    5/1〜11/30   舞うものと添える絵なし
 * 5月以降を月ごとの絵柄にする場合は、none の範囲を分けて名前を足し、各ページの絵柄の定義を足す。
 *
 * 確認用: ページの場所の末尾に #season-snow / #season-newyear / #season-exam / #season-sakura / #season-none
 * を付けると、その時期の見た目になる。
 */
(function() {
    var RANGES = {
        snow:    [[1201, 1225]],
        newyear: [[1226, 1231], [101, 110]],
        exam:    [[111, 315]],
        sakura:  [[316, 430]],
        none:    [[501, 1130]]
    };

    function ofDate(date) {
        var md = (date.getMonth() + 1) * 100 + date.getDate();
        for (var name in RANGES) {
            var r = RANGES[name];
            for (var i = 0; i < r.length; i++) {
                if (md >= r[i][0] && md <= r[i][1]) return name;
            }
        }
        return 'none';
    }

    function current() {
        var h = /^#season-(\w+)$/.exec(location.hash);
        if (h && RANGES[h[1]]) return h[1];
        return ofDate(new Date());
    }

    window.SwallowSeason = { ranges: RANGES, ofDate: ofDate, current: current };
})();
