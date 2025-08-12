const perfumes = [
  {
    nombre: "Azzaro The Night Time",
    tipo: "masculina",
    estacion: ["otoño", "invierno"],
    ocasion: ["noche"],
    aromas: ["fresco", "amaderado", "citrico"],
    precio: 80
  },
  {
    nombre: "Carolina Herrera 212 Vip",
    tipo: "masculina",
    estacion: ["otoño", "invierno"],
    ocasion: ["noche"],
    aromas: ["fresco", "aromatico", "vodka"],
    precio: 85.2
  },
  // ... (rest of the perfumes array)
];

// The following code should be placed in a <script> tag in your HTML file, not in a .js file directly
// If you want to keep this in a .js file, make sure the HTML elements exist in the DOM

window.addEventListener('DOMContentLoaded', function() {
  const aromaSelect = document.getElementById("aroma");
  const allAromas = [...new Set(perfumes.flatMap(p => p.aromas))].sort();
  allAromas.forEach(aroma => {
    const option = document.createElement("option");
    option.value = aroma;
    option.textContent = aroma.charAt(0).toUpperCase() + aroma.slice(1);
    aromaSelect.appendChild(option);
  });

  document.getElementById("perfumeForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const fragancia = document.getElementById("fragancia").value;
    const estacion = document.getElementById("estacion").value;
    const ocasion = document.getElementById("ocasion").value;
    const aroma = document.getElementById("aroma").value;

    const coincidencias = perfumes.filter(p =>
      p.tipo === fragancia &&
      (p.estacion.includes(estacion) || p.estacion.length === 0) &&
      (p.ocasion.includes(ocasion) || p.ocasion.length === 0) &&
      p.aromas.includes(aroma)
    );

    const resultado = document.getElementById("resultado");
    if (coincidencias.length > 0) {
      const ordenados = coincidencias.sort((a, b) => b.precio - a.precio);
      resultado.innerHTML = "<ol>" + ordenados.map(p => `<li>${p.nombre} - $${p.precio}</li>`).join("") + "</ol>";
    } else {
      resultado.textContent = "No encontramos una coincidencia exacta. ¡Probá otra combinación!";
    }
  });
});