function distancia(a,b){ var c=0; var n=a.length<b.length?a.length:b.length; for(var i=0;i<n;i++){ if(a[i]!=b[i]) c++ } c += Math.abs(a.length-b.length); return c; }
