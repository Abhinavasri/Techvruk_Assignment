export const getComponents = () => {
  return Promise.resolve([
    { id: 1, name: "Resistor", top: "40%", left: "50%" },
    { id: 2, name: "Capacitor", top: "60%", left: "30%" },
    { id: 3, name: "Diode", top: "20%", left: "70%" },
    { id: 4, name: "Transistor", top: "80%", left: "50%" }
  ]);
};