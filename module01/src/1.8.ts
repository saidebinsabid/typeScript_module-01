{
    // Destructuring

    const user = {
      id: 4543,
      name:{
      firstName: 'Mr',
      lastName: 'X'
      },
      contactNo: '0174632453',
      adress: "Dhaka-1212"
    };

    const {contactNo, name:{lastName:lastNa}} = user;


    // Array Destructuring
  const bros1: string[] = ["Mir", "Karim", "Rahim", "Monica", "Phoebe"];
  const bros2: string[] = ["X", "Y", "Z"];

  const [, ,bestBros, ...commonFriends] = bros1 
  }