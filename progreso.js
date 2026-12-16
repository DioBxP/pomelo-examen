// Regla del proyecto: porcentaje del presupuesto de horas que ya se usó.
// La usan la interfaz (dashboard.js) y la prueba automática (progreso.test.mjs).
export function minutosUsados(sesiones, proyecto) {
  return sesiones
    .filter(sesion => sesion.projectId === proyecto.id)
    .reduce((suma, sesion) => suma + sesion.minutes, 0)
}

export function porcentajeUsado(minutos, horasPresupuesto) {
  return Math.round(100 * minutos / (60 * horasPresupuesto))
}

// Mejora: horas restantes y estado del presupuesto.
export function estadoPresupuesto(minutos, horasPresupuesto) {
  const restantes = Math.round(60 * horasPresupuesto) - minutos
  if (restantes < 0) return {nivel: 'excedido', etiqueta: 'Excedido', restantes}
  if (porcentajeUsado(minutos, horasPresupuesto) >= 80) return {nivel: 'alerta', etiqueta: 'Cerca del límite', restantes}
  return {nivel: 'normal', etiqueta: 'En curso', restantes}
}
