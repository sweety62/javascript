function sayMyname(){
    console.log("s")
    console.log("w")
    console.log("e")
    console.log("e")
    console.log("t")
    console.log("y")
}
//sayMyname()

//function addTwonumbers(number1, number2){
    //console.log(number1+number2);

//}

function addTwonumbers(number1,number2){
    let result = number1+number2
    console.log("sweety");
     return number1+number2
}



  const result = addTwonumbers(3,5)
  //console.log("result:" ,result);



  function loginUserMessage(username) {
    if(!username){
        console.log("please enter a username");
        return
    }
    return '${username} just logged in'
  }
   //console.log (loginUserMessage("sweety"))

   //console.log(loginUserMessage())

   function calculatecartprice(val1,val2,...num1){//...is a rest or spread operator
    return num1
   }

    console.log(calculatecartprice(200,400,500,2000))



    const user = {
        username:"sweety",
        price:199
    }
    function handleobject(anyobject){
        console.log('username is ${anyobject.username}and price is ${anyobject.price}');

    }
    //handleobject(user)
    handleobject({
        username:"sam",
        price:399

    })

     const MyNewArray = [200.400,100,600]

     function returnsecondvalue(getArray){
        return getArray[1]
     }
     //console.log(returnsecondvalue(MyNewArray));
     console.log(returnsecondvalue([200,400,500,1000]));