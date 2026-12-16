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
