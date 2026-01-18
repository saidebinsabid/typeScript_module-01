{
  // ternary Operator || optional chaining || nullish coalescing

  const age: number = 18;

  if(age >= 18){
    console.log("Adult");
  }
  else{
    console.log("Not Adult");
  }
  const isAdult = age >= 18 ? "adult" : "not adult";
  console.log(isAdult);

  // nullish coalescing Operator --> null / undefined --> decision making

  const isAuthenticated = null;
  const result1 = isAuthenticated ?? "Guest"; 
  console.log({result1});

  type User = {
    name: string;
    address: {
      city: string;
      road: string;
      presentAddress: string;
      permanentAddress?: string;  
    }
  }
  const user : User ={
    name: "Sabid",
    address:{
      city: 'CTG',
      road: "hI HELLO",
      presentAddress: "bY BY"
    }
  }
  const permanentAddress = user?.address?.permanentAddress ?? "No Address Found";
  console.log({permanentAddress});
}