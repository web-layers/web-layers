function createRobot(name, battery) {
  return {
    name: name,
    battery: battery,

    charge() {
      if (this.battery + 20 > 100) {
        this.battery = 100;
      } else {
        this.battery += 20;
      }
      console.log(`Заряд батареи: ${this.battery}%`);
    },

    introduce() {
      console.log(`Привет! Я ${this.name}, мой заряд: ${this.battery}%`);
    },
  };
}