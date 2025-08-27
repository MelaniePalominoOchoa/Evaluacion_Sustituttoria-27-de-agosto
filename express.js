const express = require('express');
const app = express();

app.use(express.json());

function esPrimo(num) {
    if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;    
}
    return true;
    }

    app.get("/primo/:numero", (req, res) => {
        const numero = parseInt(req.params.numero, 10);

        if (isNaN(numero)) {
            return res.status(400).json({ error: "Debes ingresar un número válido." }); 
        }

        const n= parseInt(numero);
        res.json({ numero, esPrimo: resultado });

        if (n < 1 || n > 1000) {
    return res
      .status(400)
      .json({ error: "El número debe estar entre 1 y 1000." });
  }

  const primos = [];
  for (let i = 2; i <= n; i++) {
    if (esPrimo(i)) {
      primos.push(i);
    }
  }
  return res.json({ primos });

  const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
});

    