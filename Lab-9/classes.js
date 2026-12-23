class Vehicle {
  constructor(name) {
    this.name = name;
  }
  move() {
    console.log(this.name + " рухається");
  }
}

class Car extends Vehicle {
  honk() {
    console.log(this.name + " сигналить");
  }
}

class ElectricCar extends Car {
  move() {
    console.log(this.name + " їде тихо");
  }
}

const tesla = new ElectricCar("Tesla");
tesla.move();
tesla.honk();

console.log(tesla instanceof Vehicle);
console.log(Object.getPrototypeOf(ElectricCar.prototype) === Car.prototype);
console.log(tesla.hasOwnProperty("honk"));