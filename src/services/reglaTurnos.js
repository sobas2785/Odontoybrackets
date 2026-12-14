// Regla: un paciente no puede sacar un turno nuevo si todavía tiene
// uno pendiente o confirmado. Cuando lo marcan "atendido", ya puede.
import { supabase } from '@/supabase'
import { resolver } from './errores'

export async function pacienteTieneTurnoAbierto(pacienteId) {
  const turnos = await resolver(
    supabase
      .from('turnos')
      .select('id')
      .eq('paciente_id', pacienteId)
      .in('estado', ['pendiente', 'confirmado'])
      .limit(1),
  )
  return Boolean(turnos?.length)
}
