function calcularImpuestos(edad, ingresos){
  var imp=0
  if(edad>=18){
    if(ingresos>=1000){
      imp = ingresos*0.40
    }
  }
  return imp
}
