const categoryLabels = {
  programacion: "Programación",
  idiomas: "Idiomas",
  diseno: "Diseño",
  marketing: "Marketing",
  otros: "Otros",
};

const levelLabels = {
  basico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

export function formatPrice(price) {
  return Number(price ?? 0).toLocaleString("es-ES", {
    style: "currency",
    currency: "EUR",
  });
}

export function getCategoryLabel(category) {
  return categoryLabels[category] ?? category ?? "Sin categoría";
}

export function getLevelLabel(level) {
  return levelLabels[level] ?? level ?? "Sin especificar";
}
