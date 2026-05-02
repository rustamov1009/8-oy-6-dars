// 1 Topshiriq
console.log("1 Topshiriq");

function greet(name: string): string {
  return `Salom ${name}!`;
}

console.log(greet("Vali"));

// 2 topshiriq
console.log("2 Topshiriq");

function isAdult(age: number): boolean {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}
console.log(isAdult(7));

// 3 topshiriq
console.log("3 Topshiriq");

interface IMperson {
  name: string;
  age: number;
  city: string;
}

const person: IMperson = {
  name: "Ali",
  age: 21,
  city: "Tashkent",
};
console.log(person);

//4 topshiriq
console.log("4 Topshiriq");

const add = (a: number, b: number): number => {
  return a + b;
};
console.log(add(1, 3));

// 5 topshiriq
console.log("5 Topshiriq");

interface Product {
  name: string;
  price: number;
}

const product: Product[] = [
  {
    name: "Muka",
    price: 30,
  },
  {
    name: "Soat",
    price: 50,
  },
  {
    name: "Moshinacha",
    price: 140,
  },
  {
    name: "Shampung",
    price: 80,
  },
];
function ProductFilter(items: Product[]): any {
  return items.filter((products) => products.price < 100);
}
console.log(ProductFilter(product));

// 6 topshiriq
console.log("6 Topshiriq");

const getMax = (numbers: number[]): number => {
  let max = numbers[0] as number;

  for (let num of numbers) {
    if (num > max) {
      max = num;
    }
  }

  return max;
};
console.log(getMax([3, 7, 1, 9, 4]));
console.log(getMax([10, 5, 8]));

// 7 topshiriq

function getFullname(firstanme: string, lastname: string): string {
  return `${firstanme} ${lastname}`;
}

console.log(getFullname("Asadbek", "Norqoziyer"));
// 8 topshiriq
console.log("8 Topshiriq");

const getPowers = (num: number): { square: number; cube: number } => ({
  square: num ** 2,
  cube: num ** 3,
});
console.log(getPowers(4));
// 9 topshiriq
console.log("9 Topshiriq");

const getLengths = (world: string[]): number[] =>
  world.map((word) => word.length);

console.log(getLengths(["ali", "salom", "berdi"]));
// 10 topshiriq
console.log("10 Topshiriq");

const applyDiscount = (price: number, discount: number): number => {
  return price - (price * discount) / 100;
};

console.log(applyDiscount(100000, 20));
// 11 topshiriq
console.log("11 Topshiriq");

interface User {
  id: number;
  username: string;
  isActive: boolean;
}
const users: User[] = [
  { id: 1, username: "Asadbek", isActive: true },
  { id: 2, username: "Muhammadali", isActive: true },
  {
    id: 3,
    username: "Islomjon",
    isActive: false,
  },
  { id: 2, username: "Nurullox", isActive: false },
];
function getActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive);
}
console.log(getActiveUsers(users));
// 12 topshiriq
console.log("12 topshiriq");
const toFahrenheit = (celsius: number): number => {
  return (celsius * 9) / 5 + 32;
};
console.log(toFahrenheit(0));
// 13 topshiriq
console.log("13 Topshiriq");

const reserveSteing = (word: string): string => {
  return word.split("").reverse().join("");
};
console.log(reserveSteing("salom"));
// 14 topshiriq
console.log("14 Topshiriq");

const getGrade = (score: number): string => {
  return score >= 90 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "F";
};
console.log(getGrade(30));
//15 topshiriq
console.log("15 Topshiriq");
const getEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => num % 2 === 0);
};
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8]));
// 16 topshiriq
console.log("16 Topshiriq");
const copitalize = (word: string): string => {
  return word
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
console.log(copitalize("asadbek norqoziyev"));
// 17 topshiriq
console.log("17 Topshiriq");
interface Contact {
  name: string;
  phone: string;
  email: string;
}

const contacts: Contact[] = [
  {
    name: "Ali",
    phone: "+998901234567",
    email: "ali@gmail.com",
  },
  {
    name: "Vali",
    phone: "+998907654321",
    email: "vali@gmail.com",
  },
  {
    name: "Hasan",
    phone: "+998909998877",
    email: "hasan@gmail.com",
  },
];

function findContact(contacts: Contact[], name: string): Contact | null {
  const contact = contacts.find((contact) => contact.name === name);
  return contact || null;
}

console.log(findContact(contacts, "Ali"));
console.log(findContact(contacts, "Nodir"));
// 18 topshiriq
console.log("18 Topshiriq");
interface CardItem {
  name: string;
  price: number;
  quality: number;
}
const carditems: CardItem[] = [
  {
    name: "Sozi",
    price: 10000,
    quality: 20,
  },
  {
    name: "Bodiring",
    price: 8000,
    quality: 10,
  },
  {
    name: "Torviz",
    price: 20000,
    quality: 2,
  },
  {
    name: "Kartoshka",
    price: 4000,
    quality: 30,
  },
  {
    name: "Qovun",
    price: 30000,
    quality: 3,
  },
];
function getTotalPrice(items: CardItem[]): number {
  return items.reduce((total, item) => {
    return total + item.price * item.quality;
  }, 0);
}
console.log(getTotalPrice(carditems));
