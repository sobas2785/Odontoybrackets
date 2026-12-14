<script setup>
import { ref } from 'vue'
import { pedirRecuperacion } from '@/services/auth'

const correo = ref('')
const cargando = ref(false)
const mensaje = ref('')
const enviado = ref(false)

async function enviar() {
  mensaje.value = ''
  enviado.value = false
  try {
    cargando.value = true
    await pedirRecuperacion(correo.value.trim())
    enviado.value = true
    mensaje.value =
      'Listo. Si el correo está registrado, te enviamos un link para crear una contraseña nueva. Revisá también la carpeta de spam.'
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

      <h1>Recuperar contraseña</h1>
      <p>Escribí tu correo y te mandamos un link para elegir una contraseña nueva.</p>

      <form class="formulario" @submit.prevent="enviar">
        <label class="campo">
          <span>Correo electrónico</span>
          <input v-model="correo" type="email" placeholder="nombre@correo.com" autocomplete="email" required />
        </label>

        <p v-if="mensaje" class="mensaje" :class="enviado ? 'exito' : 'error'">{{ mensaje }}</p>

        <button type="submit" class="btn" :disabled="cargando">
          {{ cargando ? 'Enviando...' : 'Enviar link' }}
        </button>
      </form>

      <p class="pie-acceso">
        <RouterLink to="/login">← Volver a iniciar sesión</RouterLink>
      </p>
    </section>
  </main>
</template>
