
const fs = require("fs");
const path = require("path");


const RUTA_CITAS = path.join(__dirname, "citas.json");

const registrar = (nombre, edad, tipo, color, enfermedad) => {
  
  const data = fs.readFileSync(RUTA_CITAS, "utf8");
  const citas = JSON.parse(data);

  
  const nuevaCita = {
    nombre,
    edad,
    tipo,
    color,
    enfermedad,
  };

  
  citas.push(nuevaCita);

  
  fs.writeFileSync(RUTA_CITAS, JSON.stringify(citas, null, 2), "utf8");

  console.log("Cita registrada:", nuevaCita);
};

const leer = () => {
 
  const data = fs.readFileSync(RUTA_CITAS, "utf8");
  const citas = JSON.parse(data);

  console.log("Citas registradas:");
  console.log(citas);
};

module.exports = { registrar, leer };