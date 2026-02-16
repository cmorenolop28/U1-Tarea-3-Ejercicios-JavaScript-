function transcribir(adn){ var out=""; for(var i=0;i<adn.length;i++){ var l=adn[i]; if(l=="A") out+="U"; else if(l=="C") out+="G"; else if(l=="G") out+="C"; else if(l=="T") out+="A"; } return out; }
