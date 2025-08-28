const myNumbers = [1,2,3,4,5,6,7,8,9,10]

  //const newNums = myNumbers.map((num)=> { return num + 10} )


  //const newNums = myNumbers
  //.map((num) => num*10)
  //.map((num) =>num+1)
  //.filter((num) => num>=40)
  //console.log(newNums);


  //2nd method

  //reduce method


  const myNums2 =[1,2,3]

  //const myTotal = myNums2.reduce(function(ace,currval){
    //console.log(`ace:${ace} and currval:${currval}`);
    //return ace + currval
  //},0)

const myTotal = myNums2.reduce((ace,curr)=> ace+curr,0)

  console.log(myTotal);

  const shoppingcart = [
    {
        itemName: "js course",
        price:2999 
    },
    {
        itemName: "java course",
        price:3999
    },
    {
        itemName: "rubycourse",
        price:4999 
    },
    {
        itemName: "ruby course",
        price:2999 
    },
    {
        itemName: "c course",
        price:5999 
    }

  ]

   const pricetopay = shoppingcart.reduce(( ace,item) =>  ace+item.price,0)
  console.log(pricetopay);