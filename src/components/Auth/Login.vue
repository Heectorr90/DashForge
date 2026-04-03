<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";

const emit = defineEmits(["success"]);
const authStore = useAuthStore();

// DEMO
const DEMO_EMAIL = "test@example.com";
const DEMO_PASSWORD = "123456";

const email = ref("");
const password = ref("");
const showPassword = ref(false);

const loading = ref(false);
const error = ref("");

// VALIDACIÓN
const validate = () => {
  if (!email.value) return "El email es requerido";
  if (!/.+@.+\..+/.test(email.value)) return "Email inválido";
  if (!password.value) return "La contraseña es requerida";
  if (password.value.length < 6) return "Mínimo 6 caracteres";
  return null;
};

// LOGIN
const handleLogin = async () => {
  const validationError = validate();

  if (validationError) {
    error.value = validationError;
    return;
  }

  try {
    loading.value = true;
    error.value = "";

    await authStore.login({
      email: email.value,
      password: password.value,
    });

    emit("success");
  } catch (e) {
    error.value = "Credenciales incorrectas";
  } finally {
    loading.value = false;
  }
};

// AUTOLLENADO DEMO
const fillDemo = () => {
  email.value = DEMO_EMAIL;
  password.value = DEMO_PASSWORD;
};

// COPIAR
const copy = (text) => {
  navigator.clipboard.writeText(text);
};
</script>

<template>
  <form @submit.prevent="handleLogin" class="space-y-4">
    <h2 class="text-2xl font-semibold text-center">Iniciar sesión</h2>

    <!-- ALERTA DEMO -->
    <div
      class="bg-blue-50 border border-blue-200 text-blue-800 rounded-lg p-3 text-center text-xs"
    >
      <span class="font-bold">Acceso de Administrador (DEMO)</span>

      <hr class="my-2 border-blue-200" />

      <div class="space-y-2">
        <div class="flex justify-center items-center gap-2">
          <span class="font-semibold">Email:</span>
          <span class="px-2 py-1 bg-white rounded font-mono">
            {{ DEMO_EMAIL }}
          </span>
          <button
            type="button"
            @click="copy(DEMO_EMAIL)"
            class="text-blue-500 hover:text-blue-700"
          >
            Copiar
          </button>
        </div>

        <div class="flex justify-center items-center gap-2">
          <span class="font-semibold">Contraseña:</span>
          <span class="px-2 py-1 bg-white rounded font-mono">
            {{ DEMO_PASSWORD }}
          </span>
          <button
            type="button"
            @click="copy(DEMO_PASSWORD)"
            class="text-blue-500 hover:text-blue-700"
          >
            Copiar
          </button>
        </div>

        <button
          type="button"
          @click="fillDemo"
          class="text-blue-600 hover:underline mt-1"
        >
          Usar cuenta demo
        </button>
      </div>
    </div>

    <!-- EMAIL -->
    <div>
      <label class="text-sm font-medium text-gray-600">Email</label>
      <input
        v-model="email"
        type="email"
        placeholder="correo@ejemplo.com"
        class="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
    </div>

    <!-- PASSWORD -->
    <div>
      <label class="text-sm font-medium text-gray-600">Contraseña</label>

      <div class="relative mt-1">
        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="••••••••"
          class="w-full border rounded-lg p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <button
          type="button"
          class="absolute right-3 top-2 text-gray-500 hover:text-gray-700"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? "🙈" : "👁️" }}
        </button>
      </div>
    </div>

    <!-- ERROR -->
    <div
      v-if="error"
      class="bg-red-50 border border-red-200 text-red-600 text-sm p-2 rounded"
    >
      {{ error }}
    </div>

    <!-- BOTÓN -->
    <button
      type="submit"
      class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition disabled:opacity-50"
      :disabled="loading"
    >
      {{ loading ? "Entrando..." : "Ingresar" }}
    </button>
  </form>
</template>
