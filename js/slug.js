/* 하베스트 타임스 메뉴 주소(슬러그) 규칙. 브라우저·404 페이지·검색용 생성기(build-seo.cjs)가 같은 규칙을 씁니다. */
(function (root) {
  var RESERVED = ['css','js','assets','scripts','sql','img','images','fonts','docs','api','github','index','list','article','board','page','member','mall','network','organization','guide','admin','editor','search','sitemap','rss','robots','favicon','404','cname','section'];
  function one(s) {
    var k = String((s && s.code) || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (!k || RESERVED.indexOf(k) >= 0 || /^\d+$/.test(k)) k = 'section-' + s.id;
    return k;
  }
  function map(sections) {
    var list = (sections || []).filter(function (x) { return x && x.visible !== false; }).slice().sort(function (a, b) { return a.id - b.id; });
    var used = {}, out = {};
    list.forEach(function (x) { var k = one(x); if (used[k]) k = 'section-' + x.id; used[k] = 1; out[x.id] = k; });
    return out;
  }
  var api = { one: one, map: map, RESERVED: RESERVED };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TN_SLUG = api;
})(this);
