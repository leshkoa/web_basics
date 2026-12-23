const car = { speedometer: 0 };

Object.defineProperties(car, {
  setSpeedometer: { value: function (speed) { this.speedometer = speed; } },
  getSpeedometer: { value: function () { return this.speedometer; } },
  clearSpeedometr: { value: function () { this.speedometer = 0; } }
});

car.setSpeedometer(100);
console.log(car.getSpeedometer()); 
car.clearSpeedometr();
console.log(car.getSpeedometer());