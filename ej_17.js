function capitalizar(txt){ if(txt=="") return ""; var a=txt.split(" "); for(var i=0;i<a.length;i++){ if(a[i]!=""){ a[i]=a[i][0].toUpperCase()+a[i].slice(1) } } return a.join(" "); }
