import {test} from 'node:test'
import assert from 'node:assert/strict'
import {minutosUsados, porcentajeUsado, estadoPresupuesto} from './progreso.js'

const biblioteca = {id: 'p1', name: 'Biblioteca', budget: 10}
const sesiones = [
  {id: 's1', projectId: 'p1', minutes: 120},
  {id: 's2', projectId: 'p2', minutes: 600}
]

test('Registrar una sesión aumenta el porcentaje de horas usadas de su proyecto', () => {
  const antes = porcentajeUsado(minutosUsados(sesiones, biblioteca), biblioteca.budget)
  assert.equal(antes, 20)

  const nuevas = [...sesiones, {id: 's3', projectId: 'p1', minutes: 180}]
  const despues = porcentajeUsado(minutosUsados(nuevas, biblioteca), biblioteca.budget)
  assert.equal(despues, 50)
})

test('El porcentaje supera 100 cuando se excede el presupuesto', () => {
  assert.equal(porcentajeUsado(600, 10), 100)
  assert.equal(porcentajeUsado(750, 10), 125)
})

test('El estado avisa desde el 80 % y al exceder el presupuesto', () => {
  assert.deepEqual(estadoPresupuesto(300, 10), {nivel: 'normal', etiqueta: 'En curso', restantes: 300})
  assert.deepEqual(estadoPresupuesto(480, 10), {nivel: 'alerta', etiqueta: 'Cerca del límite', restantes: 120})
  assert.deepEqual(estadoPresupuesto(600, 10), {nivel: 'alerta', etiqueta: 'Cerca del límite', restantes: 0})
  assert.deepEqual(estadoPresupuesto(645, 10), {nivel: 'excedido', etiqueta: 'Excedido', restantes: -45})
})
