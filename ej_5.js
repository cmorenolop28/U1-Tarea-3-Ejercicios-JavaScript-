function likes(n){ if(n<1000)return ""+n; if(n<1000000)return parseInt(n/1000)+"K"; return parseInt(n/1000000)+"M"; }
