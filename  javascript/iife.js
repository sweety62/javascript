//immediately invoked function expressions(IIFE)

(function chai(){
    //named IIFE
    console.log(`DB CONNECTED`);
})();//global scope ke variable ko hatane ke liye iife ka use karte hai
//FOR ADDING TWO IIFE WE SHOULD ADD SEMICOLON(;)

( (name)=>{
    console.log(`DB CONNECTED TWO ${name}`);
})('hitesh')
