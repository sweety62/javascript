const user = {
    username:"hitesh",
    price:999,
    welcomemessage:function(){
        console.log(`${ this.username},welcome to website`);
        //console.log(this);
    }
}
//user.welcomemessage()
//user.username = "sam"
//user.welcomemessage()
//console.log(this);
//function sweety(){
    //let username = "hitesh"
   // console.log(this.username);
//}
//sweety()
//const sweety = function (){
    //let username = "hitesh"
    //console.log(this.username)
//}
//sweety()
const sweety = ()=>{
    let username = "hitesh"
    console.log(this)

}
//sweety()
//arrow function
//syntax of arrow function->(){}

//const addtwo = (num1,num2)=>{ ///explict return
    //return num1+num2            //if we rap in curly brackets then must write return
//}
//console.log(addtwo(3,4))
//2nd method to use arrow function
//const addtwo = (num1,num2)=> num1+num2
//const addtwo = (num1,num2)=> (num1+num2) //implict return
//if we rap in parenthesis then there is no need of write return in arrow function.
                            
const addtwo = (num1,num2) =>({username:"hitesh"})
console.log(addtwo(3,4))


//arrow function are generally used in loop
//const myArray = [2,5,3,7,8]
//myArray.forEach()