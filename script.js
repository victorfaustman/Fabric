const fabrics = [
  {article: "SALVA LINEN", design: "AT3802020", width: 150, weight: 235, composition: "15% LIN / 43% COT / 31% PES / 11% VIS", color: "бежевый", pattern: "однотон", image: "images/AT3802020.jpg"},
  {article: "WOOL MORENO COAT", design: "AT3802405", width: 150, weight: 395, composition: "15% WO / 60% ACR / 15% COT / 10% OF", color: "серый", pattern: "однотон", image: "images/AT3802405.jpg"},
  {article: "LOAN", design: "AT3910453", width: 150, weight: 541, composition: "30% WO / 20% COT / 50% PES", color: "клетка", pattern: "клетка", image: "images/AT3910453.jpg"},
  {article: "JULIETTE", design: "AT3910935", width: 150, weight: 310, composition: "40% COT / 60% PES", color: "розовый", pattern: "однотон", image: "images/AT3910935.jpg"},
  {article: "MAGNOLIA", design: "AT3801881", width: 150, weight: 300, composition: "50% ACR / 30% COT / 20% PES", color: "многоцветный", pattern: "твид", image: "images/AT3801881.jpg"},
  {article: "RAISA", design: "AT3801896", width: 150, weight: 300, composition: "70% ACR / 20% COT / 10% PES", color: "многоцветный", pattern: "твид", image: "images/AT3801896.jpg"},
  {article: "COHEN", design: "AT3802314", width: 150, weight: 300, composition: "70% ACR / 20% COT / 10% PES", color: "чёрный", pattern: "полоска", image: "images/AT3802314.jpg"},
  {article: "PINKBERRY", design: "AT3801858", width: 150, weight: 246, composition: "70% ACR / 20% COT / 10% PES", color: "розовый", pattern: "клетка", image: "images/AT3801858.jpg"},
  {article: "OCEAN", design: "AT3801808", width: 150, weight: 302, composition: "50% ACR / 20% COT / 20% PES / 10% OF", color: "синий", pattern: "однотон", image: "images/AT3801808.jpg"},
  {article: "EAGLE", design: "AT3801782", width: 150, weight: 273, composition: "50% ACR / 20% COT / 20% PES / 10% OF", color: "серый", pattern: "однотон", image: "images/AT3801782.jpg"}
];

function renderCatalog() {
  const container = document.getElementById("catalog");
  container.innerHTML = "";
  fabrics.forEach(fabric => {
    if (filterFabric(fabric)) {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${fabric.image}" alt="${fabric.article}">
        <h3>${fabric.article}</h3>
        <p><strong>Design:</strong> ${fabric.design}</p>
        <p><strong>Width:</strong> ${fabric.width} см</p>
        <p><strong>Weight:</strong> ${fabric.weight} г/м²</p>
        <p><strong>Composition:</strong> ${fabric.composition}</p>
      `;
      container.appendChild(card);
    }
  });
}

function filterFabric(fabric) {
  const selectedColors = [...document.querySelectorAll(".filter.color:checked")].map(cb => cb.value);
  const selectedPatterns = [...document.querySelectorAll(".filter.pattern:checked")].map(cb => cb.value);
  const selectedComps = [...document.querySelectorAll(".filter.comp:checked")].map(cb => cb.value);

  if (selectedColors.length && !selectedColors.includes(fabric.color)) return false;
  if (selectedPatterns.length && !selectedPatterns.includes(fabric.pattern)) return false;
  if (selectedComps.length && !selectedComps.some(c => fabric.composition.toLowerCase().includes(c))) return false;

  return true;
}

document.querySelectorAll(".filter").forEach(cb => cb.addEventListener("change", renderCatalog));

renderCatalog();
