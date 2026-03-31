(function(){
  var html = document.documentElement.outerHTML || '';
  var m = html.match(/https?:\/\/detail\.1688\.com\/offer\/\d+\.html/g) || [];
  var uniq = Array.from(new Set(m));
  var m2 = html.match(/\/offer\/\d+\.html/g) || [];
  var uniq2 = Array.from(new Set(m2));
  return {
    htmlLen: html.length,
    detailCount: uniq.length,
    detailLinks: uniq.slice(0, 80),
    relCount: uniq2.length,
    relSample: uniq2.slice(0, 80)
  };
})()
