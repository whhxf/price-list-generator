(function(){
  var img = document.querySelector('img.main-picture');
  if(!img) return {error:'no img'};
  var rk = Object.keys(img).find(function(k){return k.indexOf('__reactInternalInstance')===0;});
  if(!rk) return {error:'no react key'};
  var fiber = img[rk];
  var rows = [];
  var cur = fiber;
  for(var i=0;i<20 && cur;i++){
    var props = cur.memoizedProps || cur.pendingProps || null;
    var snap = {i:i, tag:cur.tag, type: (cur.type&&cur.type.name) || (typeof cur.type==='string'?cur.type:typeof cur.type), key:cur.key||''};
    if(props){
      var pkeys = Object.keys(props);
      snap.propKeys = pkeys.slice(0,20);
      // gather potential link/id fields
      var suspects = {};
      ['href','url','link','offerId','offerid','offerUrl','id','itemId','title','name','source','data'].forEach(function(k){
        if(props[k]!==undefined) suspects[k]=props[k];
      });
      // shallow scan nested source/data
      ['source','data','item','itemData'].forEach(function(k){
        if(props[k] && typeof props[k]==='object'){
          try{
            var o=props[k];
            var kk=Object.keys(o).slice(0,30);
            suspects[k+'_keys']=kk;
            ['offerId','offerid','id','url','href','detailUrl','offerUrl','title','name','price'].forEach(function(sk){
              if(o[sk]!==undefined) suspects[k+'_'+sk]=o[sk];
            });
          }catch(e){}
        }
      });
      snap.suspects = suspects;
    }
    rows.push(snap);
    cur = cur.return;
  }
  return rows;
})()
