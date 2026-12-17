function title(text: string): void {
  console.log(`\n========== ${text} ==========`);
}

title("1) Object");

const phone = {
  brand: "Samsung",
  price: 15000,
  call(number: string): void {
    console.log(`${this.brand} is calling ${number}...`);
  },
};

console.log(phone);
console.log(phone.brand);
phone.price = 14000;
console.log(phone.price);
phone.call("0100");
console.log(typeof phone);
console.log(phone instanceof Object);

title("2) Array");

const phones: string[] = ["Samsung", "iPhone", "Oppo"];
console.log(phones[0]);
console.log(phones.length);
console.log(Array.isArray(phones));

const products = [
  { name: "Laptop", price: 20000 },
  { name: "Mouse", price: 500 },
];
console.log(products[1].name);

title("3) Function");

function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;

console.log(add(2, 3));
console.log(multiply(4, 5));
console.log(typeof add);

title("4) Class + Constructor");

class Car {
  brand: string;
  color: string;

  constructor(b: string, c: string) {
    this.brand = b;
    this.color = c;
    console.log(`عربية جديدة اتعملت: ${this.brand} لونها ${this.color}`);
  }

  describe(): string {
    return `${this.brand} (${this.color})`;
  }
}

const car1 = new Car("Toyota", "red");
const car2 = new Car("BMW", "black");
console.log(car1.describe());
console.log(car2.describe());
console.log(car1 instanceof Car);

title("5) Constructor Shortcut");

class User {
  constructor(
    public name: string,
    public age: number,
    public role: string = "guest",
    public email?: string,
  ) {
    if (age < 0) {
      throw new Error("العمر ماينفعش يكون بالسالب");
    }
  }

  greet(): string {
    return `Hi ${this.name}, you are ${this.role}`;
  }
}

const u1 = new User("Abdo", 25);
const u2 = new User("Sara", 30, "admin", "sara@mail.com");
console.log(u1.greet());
console.log(u2.greet());
console.log(u1.email);

try {
  new User("Ali", -5);
} catch (e) {
  console.log("Error:", (e as Error).message);
}

title("6) private & readonly");

class BankAccount {
  private balance = 0;
  constructor(public readonly id: number) {}

  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("المبلغ لازم يكون أكبر من صفر");
      return;
    }
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount(1);
acc.deposit(500);
acc.deposit(-100);
console.log(acc.getBalance());

title("7) extends + super");

class Person {
  constructor(public name: string) {}

  introduce(): string {
    return `I am ${this.name}`;
  }
}

class Employee extends Person {
  constructor(name: string, public job: string) {
    super(name);
  }

  introduce(): string {
    return `${super.introduce()} and I work as ${this.job}`;
  }
}

const emp = new Employee("Abdo", "QA Engineer");
console.log(emp.name);
console.log(emp.job);
console.log(emp.introduce());
console.log(emp instanceof Person);

title("8) Abstract Class");

abstract class Animal {
  constructor(public name: string) {}

  eat(): void {
    console.log(`${this.name} is eating`);
  }

  abstract makeSound(): void;
}

class Cat extends Animal {
  makeSound(): void {
    console.log(`${this.name} says Meow 🐱`);
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  makeSound(): void {
    console.log(`${this.name} (${this.breed}) says Woof 🐶`);
  }
}

const animals: Animal[] = [new Cat("Mishmish"), new Dog("Rex", "German Shepherd")];
for (const animal of animals) {
  animal.eat();
  animal.makeSound();
}

title("9) Interface");

interface Loggable {
  log(): void;
}

interface Payable {
  pay(amount: number): void;
}

class Order implements Loggable, Payable {
  private paid = 0;
  constructor(private orderId: number) {}

  log(): void {
    console.log(`Order #${this.orderId}, paid: ${this.paid} EGP`);
  }

  pay(amount: number): void {
    this.paid += amount;
  }
}

const order = new Order(101);
order.pay(300);
order.log();

interface Product {
  name: string;
  price: number;
  inStock?: boolean;
}
const laptop: Product = { name: "Laptop", price: 20000, inStock: true };
console.log(laptop);

title("10) All Together");

interface CartItem {
  name: string;
  price: number;
}

abstract class BaseCart {
  protected items: CartItem[] = [];

  add(item: CartItem): void {
    this.items.push(item);
  }

  total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  abstract discount(): number;

  finalPrice(): number {
    return this.total() - this.discount();
  }
}

class NormalCart extends BaseCart {
  discount(): number {
    return 0;
  }
}

class PremiumCart extends BaseCart {
  discount(): number {
    return this.total() * 0.1;
  }
}

const items: CartItem[] = [
  { name: "Laptop", price: 20000 },
  { name: "Mouse", price: 500 },
];

const carts: BaseCart[] = [new NormalCart(), new PremiumCart()];
carts.forEach((cart) => {
  items.forEach((item) => cart.add(item));
  console.log(`${cart.constructor.name}: total = ${cart.total()}, final = ${cart.finalPrice()}`);
});

export {};
