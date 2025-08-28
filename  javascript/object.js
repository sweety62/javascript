//object literals
const mysym = Symbol("key1")
const JsUser = {
    name:"hitesh",
    "full name":"hitesh choudhary",
    age:18,
    location:"Jaipur",
    email:"Hitesh@google.com",
    isLoggedIN :false,
    lastlogginDays:["monaday","saturday"]


}



//how to access the objects

console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["fullname"])
console.log(JsUser["my sym"])


JsUser.email = "Hitesh@gmail.com"
//Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
console.log(JsUser);


JsUser.greeting = function(){
    console.log("hello JsUser");
}
    JsUser.greetingTwo = function(){
        console.log("Hello JsUser",'${this.name}');
    }
    console.log(JsUser.greeting());
    console.log(JsUser.greetingTwo());
