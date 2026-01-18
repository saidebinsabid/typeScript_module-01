{
  // Learning Function
// Normal Function
// Arrow Function

function add (num1: number, num2: number = 10): number{
  return num1 + num2;
} 

// add(2, true)

const addArrow = (num1: number, num2: number): number => num1 + num2;

// Object --> function --> method

const poorUser = {
  name: 'Sabid',
  balance: 0,
  addBalance(balance: number): string{
    return `My Balance is: ${this.balance + balance}`;
  }
}

const arr: number[] = [1, 3, 10];
const newArr: number[] = arr.map((elem: number)=> elem * elem)
}