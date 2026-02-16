function bmi(peso, altura){
  var r = peso/(altura*altura)
  if(r<18.5){ return "Bajo de peso" }
  if(r>=18.5 && r<=24.9){ return "Normal" }
  if(r>=25 && r<=29.9){ return "Sobrepeso" }
  return "Obeso"
}
