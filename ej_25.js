function terminanConS(arr){ var r=[]; for(var i=0;i<arr.length;i++){ var p=arr[i]; if(p && p[p.length-1].toLowerCase()=="s"){ r.push(p) } } return r; }
