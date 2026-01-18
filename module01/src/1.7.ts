{
  // Spread Operator
  // RestOperator
  // Destructuring


  // Spread Operator
  const bros1: string[] = ["Mir", "Karim", "Rahim"];
  const bros2: string[] = ["X", "Y", "Z"];
  bros1.push(...bros2);

  const mentors = {
    typeScript: 'Sakib',
    redux: 'Mir',
    dbms: "Mizan"
  }
  const mentors2 = {
    prisma: 'Firoz',
    next: 'Tonmoy',
    cloud: "Nahid"
  }

  const mentorList = {
    ...mentors,
    ...mentors2
  }



  // Rest Operator

  const greetFriends = (...friends: string[])=>{
    // console.log(`Hi ${fri1} ${fri2} ${fri3}`);
    friends.forEach((friend: string)=> console.log(`Hi ${friend}`))
  }
  greetFriends('Abul', 'Kabul', 'Babul')











}