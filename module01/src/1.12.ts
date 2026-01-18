{
  // Nullable Type

  const searchName= (vale: string | null)=>{
    if(vale){
      console.log("Searching...");
    }
    else{
      console.log("There is nothing to search!!!");
    }
  }
  searchName(null);

  // Unknown Type

  const getSpeedInMeterPerSecond = (value: unknown) => {
  if (typeof value === "number") {
    const convertedSpeed = (value * 1000) / 3600;
    console.log(`The speed is ${convertedSpeed} ms^-1`);
  }
  else if (typeof value === 'string') {
    const [num, ] = value.split(' ');
    // console.log(num);
    const convertedSpeed = (parseFloat(value) * 1000) / 3600;
    console.log(convertedSpeed);
  }
  else{
    console.log("Wrong Input");
  }
};

getSpeedInMeterPerSecond(`1000 kmh^-1`);


// Never

function throwError(msg: string): never {
  throw new Error(msg);
}

throwError("Muskil se error hoyga");


}