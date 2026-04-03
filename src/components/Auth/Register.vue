<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";

const emit = defineEmits(["success"]);
const authStore = useAuthStore();

const name = ref("");
const email = ref("");
const password = ref("");
const passwordConfirmation = ref("");

const showPassword = ref(false);
const showPasswordConfirm = ref(false);

const loading = ref(false);
const error = ref("");

// VALIDACIÓN
const validate = () => {
  if (!name.value) return "El nombre es requerido";
  if (name.value.length < 3) return "Mínimo 3 caracteres";

  if (!email.value) return "El email es requerido";
  if (!/.+@.+\..+/.test(email.value)) return "Email inválido";

  if (!password.value) return "La contraseña es requerida";
  if (password.value.length < 6) return "Mínimo 6 caracteres";

  if (!passwordConfirmation.value) return "Confirma tu contraseña";
  if (password.value !== passwordConfirmation.value)
    return "Las contraseñas no coinciden";

  return null;
};

// REGISTER
const handleRegister = async () => {
  const validationError = validate();

  if (validationError) {
    error.value = validationError;
    return;
  }

  try {
    loading.value = true;
    error.value = "";

    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value,
    });

    emit("success"); // cierra modal
  } catch (e) {
    // si Laravel manda errores
    if (e.response?.data?.message) {
      error.value = e.response.data.message;
    } else {
      error.value = "Error al registrarse";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold mb-4">Crear cuenta</h2>

    <!-- NAME -->
    <input
      v-model="name"
      type="text"
      placeholder="Nombre"
      class="w-full border rounded p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
    />

    <!-- EMAIL -->
    <input
      v-model="email"
      type="email"
      placeholder="Email"
      class="w-full border rounded p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
    />

    <!-- PASSWORD -->
    <div class="relative mb-3">
      <input
        v-model="password"
        :type="showPassword ? 'text' : 'password'"
        placeholder="Password"
        class="w-full border rounded p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <button
        type="button"
        class="absolute right-2 top-2 text-sm text-gray-500"
        @click="showPassword = !showPassword"
      >
        {{ showPassword ? "🙈" : "👁️" }}
      </button>
    </div>

    <!-- CONFIRM PASSWORD -->
    <div class="relative mb-3">
      <input
        v-model="passwordConfirmation"
        :type="showPasswordConfirm ? 'text' : 'password'"
        placeholder="Confirmar password"
        class="w-full border rounded p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <button
        type="button"
        class="absolute right-2 top-2 text-sm text-gray-500"
        @click="showPasswordConfirm = !showPasswordConfirm"
      >
        {{ showPasswordConfirm ? "🙈" : "👁️" }}
      </button>
    </div>

    <!-- ERROR -->
    <p v-if="error" class="text-red-500 text-sm mb-2">
      {{ error }}
    </p>

    <!-- BOTÓN -->
    <button
      @click="handleRegister"
      class="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded transition"
      :disabled="loading"
    >
      {{ loading ? "Creando..." : "Crear cuenta" }}
    </button>
  </div>
</template>
