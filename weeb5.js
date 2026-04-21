let Questions=[["1+1= ?","2"],["quel est capitale de maroc: ?","rabat"],["quel est capitale de france: ?","paris"]];
let score=0;
function lancerquiz(){
for (let i=0;i<3;i++){
  let ve=prompt(Questions[i][0]);
  if (ve==Questions[i][1]){
    window.alert("reponse correct")
    score=score+1;
  }else{
    window.alert("reponse incorrect!")
  }
}}