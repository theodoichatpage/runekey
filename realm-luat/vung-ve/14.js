veVung(14,{ground:'53404b',trail:'ad8270',sky:'67223d',fog:'e88056',khoi:{
 'dau-rong'(x,y){
  if(y>.7)return [-.12,.08]
  return [0,(y<.24?.32:.64)*tronVe(x-.45,.45)]
 },
 xuong:(x,y)=>[(.55-x)*.32,.09+(.95-x)*.44*tronVe(y-.39,.61)],
 cong:(x,y)=>[0,y>.65?.24:.14+tronVe(Math.abs(x-.5)-.3,.15)],
 hang:(x,y)=>[0,1.3*tronVe(x-.5)*(1-y*.52)*(Math.abs(x-.5)<.23&&y<.52?.45:1)]
}})
