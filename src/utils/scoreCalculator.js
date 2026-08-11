export function calculateScore(data){


let score = 0



// ❤️ ضربان قلب
if(data.heart >= 60 && data.heart <= 100){

score += 25

}
else{

score += 15

}



// 😴 خواب
if(data.sleep >= 85){

score += 25

}
else if(data.sleep >= 70){

score += 20

}
else{

score += 10

}



// 💚 ریکاوری
if(data.recovery >= 85){

score += 25

}
else if(data.recovery >= 70){

score += 20

}
else{

score += 10

}



// ⚡ فعالیت
if(data.activity >= 8000){

score += 25

}
else if(data.activity >= 5000){

score += 20

}
else{

score += 10

}



return score


}