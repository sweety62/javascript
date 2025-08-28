//(1)if

const isUserloggedIn = true
const temperature =41
if(temperature ===41){
    console.log("less than 50")

}else{
    console.log("temperature is greater than 50");
}
console.log("executed");

//<,>,<=,>=,==,!=,===,!==

//const score =200
//if(score >100){
    //const power ="fly"
    //console.log(`user power: ${power}`);
//}
//console.log(`user power:${power}`);




//nested if else




//const balance = 1000
//if(balance>500)console.log("test"),console.log("test2");
//if(balance<500){
    //console.log("less than 500");
//}
//else if(balance<750){
    //console.log("less than 750");
//}
//else if(balance<900){
    //console.log("less than 900");
//}
//else{
    //console.log("less than 1200");
//}

const UserloggedIn = true
const debitcard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(UserloggedIn&&debitcard&&2==2){
    console.log("Allow to buy course");
}
if(loggedInFromGoogle||loggedInFromEmail){
    console.log("user logged in");
}


//switch

//syntax
//switch(key){
//case value:
//....break;

//default:
    //break;



//}


const month = "march"
switch (month){

    
    case 1:
        console.log("january");
        break;

    case 2:
        console.log("february");
        break;
    case "march":
        console.log("march");
        break;
    case 4:
        console.log("april");
        break;
    case 5:
        console.log("may");
        break;
    case 6:
        console.log("june");
        break;
    case 7:
        console.log("july");
        break;
    case 8:
        console.log("august");
        break;
    case 9:
        console.log("september");
        break;
    case 10:
        console.log("october");
        break;
    case 11:
        console.log("november");
        break;
    case 12:
        console.log("december");
        break;
    default:
        console.log("default case match");


}








   