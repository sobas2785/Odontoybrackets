<script setup>
import { onMounted, ref } from 'vue'
import { cargarSesion, restablecerContrasena, sesion } from '@/services/auth'

const linkValido = ref(false)
const verificando = ref(true)
const nueva = ref('')
const repetir = ref('')
const cargando = ref(false)
const mensaje = ref('')
const exito = ref(false)

onMounted(async () => {
  await cargarSesion()
  linkValido.value = Boolean(sesion.usuario)
  verificando.value = false
})

async function guardar() {
  mensaje.value = ''
  if (nueva.value.length < 6) {
    mensaje.value = 'La contraseña debe tener al menos 6 caracteres.'
    return
  }
  if (nueva.value !== repetir.value) {
    mensaje.value = 'Las contraseñas no coinciden.'
    return
  }
  try {
    cargando.value = true
    await restablecerContrasena(nueva.value)
    exito.value = true
    mensaje.value = 'Listo, tu contraseña se cambió correctamente.'
  } catch (error) {
    mensaje.value = error.message
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <main class="pagina-acceso">
    <section class="tarjeta-acceso">
      <div class="marca-acceso">
        <img src="/favicon.svg" alt="" />
        <span class="nombre-marca">Odontoybrackets</span>
      </div>

      <h1>Elegí tu contraseña nueva</h1>

      <p v-if="verificando">Verificando el link...</p>

      <template v-else-if="!linkValido">
        <p class="mensaje error">El link venció o no es válido. Pedí uno nuevo.</p>
        <p class="pie-acceso">
          <RouterLink to="/recuperar-contrasena">Pedir otro link</RouterLink>
        </p>
      </template>

      <form v-else-if="!exito" class="formulario" @submit.prevent="guardar">
        <label class="campo">
          <span>Contraseña nueva</span>
          <input v-model="nueva" type="password" placeholder="Mínimo 6 caracteres" autocomplete="new-password" required />
        </label>
        <label class="campo">
          <span>Repetir contraseña nueva</span>
          <input v-model="repetir" type="password" autocomplete="new-password" required />
        </label>

        <p v-if="mensaje" class="mensaje error">{{ mensaje }}</p>

        <button type="submit" class="btn" :disabled="cargando">
          {{ cargando ? 'Guardando...' : 'Guardar contraseña' }}
        </button>
      </form>

      <template v-else>
        <p class="mensaje exito">{{ mensaje }}</p>
        <RouterLink class="btn" to="/agenda">Ir a la agenda</RouterLink>
      </template>
    </section>
  </main>
</template>
