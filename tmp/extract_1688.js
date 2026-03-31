(function(){
  function getText(el){
    if(!el) return '';
    return (el.textContent||'').replace(/\s+/g,' ').trim();
  }
  function pickText(root, selectors){
    for(var i=0;i<selectors.length;i++){
      var n = root.querySelector(selectors[i]);
      var t = getText(n);
      if(t) return t;
    }
    return '';
  }
  function pickImg(root){
    var n = root.querySelector('img');
    if(!n) return '';
    return n.getAttribute('data-src') || n.getAttribute('data-lazy-src') || n.src || '';
  }

  var anchors = Array.from(document.querySelectorAll('a[href]'));
  var offerLinks = anchors.filter(function(a){
    var h = a.href || '';
    return h.indexOf('/offer/')>-1 || h.indexOf('offer/')>-1 || h.indexOf('detail.1688.com')>-1;
  });

  var items = [];
  var seen = {};
  for(var i=0;i<offerLinks.length;i++){
    var a = offerLinks[i];
    var href = a.href || '';
    if(!href || seen[href]) continue;
    seen[href] = 1;

    var card = a.closest('li,div,article') || document;
    var name = (a.getAttribute('title')||'').trim() || getText(a);
    if(!name || name.length<4){
      name = pickText(card, ['h2','h3','.title','.desc','[class*="title"]','[class*="name"]']);
    }
    var priceRaw = pickText(card, ['.price','[class*="price"]','[class*="amount"]','em','strong']);
    var image_url = pickImg(card);

    if(name || priceRaw || image_url){
      items.push({name:name, priceRaw:priceRaw, image_url:image_url, link:href});
    }
    if(items.length>=30) break;
  }

  return {
    title: document.title,
    url: location.href,
    totalAnchors: anchors.length,
    offerLinks: offerLinks.length,
    count: items.length,
    items: items
  };
})()
