<template>
  <div>
    <!-- DASHBOARDS -->

    <div class="bg-gray-200 p-2 flex justify-between items-center">
      <!-- IZQUIERDA -->
      <div class="flex gap-2 items-center">
        <button
          v-for="(val, key) in store.dashboards"
          :key="key"
          class="flex items-center gap-1 px-3 py-1 rounded"
          :class="{
            'bg-blue-500 text-white': store.currentDashboardId === key,
            'bg-white': store.currentDashboardId !== key,
          }"
          @click="store.switchDashboard(key)"
        >
          {{
            key.toString().startsWith("dashboard-")
              ? key
              : `${store.dashboardNames[key]} - ${key}`
          }}

          <span
            class="text-red-500 ml-1 cursor-pointer"
            @click.stop="store.deleteDashboard(key)"
          >
            ✕
          </span>
        </button>

        <button
          @click="store.createDashboard"
          class="px-3 py-1 bg-green-500 text-white rounded"
        >
          + Nuevo
        </button>
      </div>

      <!-- DERECHA -->
      <div class="flex gap-2 items-center">
        <!-- NO LOGUEADO -->
        <template v-if="!authStore.isAuthenticated">
          <button
            @click="openLogin"
            class="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Login
          </button>

          <button
            @click="openRegister"
            class="px-3 py-1 bg-green-500 text-white rounded"
          >
            Register
          </button>
        </template>

        <!-- LOGUEADO -->
        <template v-else>
          <!-- GUARDAR -->
          <button
            @click="handleSave"
            class="px-3 py-1 bg-purple-600 text-white rounded"
          >
            Guardar
          </button>

          <span
            class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold"
          >
            <div
              class="w-6 h-6 flex items-center justify-center rounded-full bg-blue-500 text-white text-xs"
            >
              {{ authStore.user?.name?.charAt(0) }}
            </div>

            {{ authStore.user?.name }}
          </span>

          <button
            @click="logout"
            class="px-3 py-1 bg-red-500 text-white rounded"
          >
            Cerrar sesión
          </button>
        </template>
      </div>
    </div>

    <!-- APP -->
    <div class="flex h-screen">
      <Sidebar />
      <Canvas />
      <PropertiesPanel />
    </div>

    <div style="margin-bottom: 10px">
      <button @click="toggleMode">
        {{ store.isEditing ? "Modo Preview" : "Modo Editar" }}
      </button>

      <button @click="exportDashboard">Exportar</button>

      <button @click="importDashboard">Importar</button>
    </div>
  </div>

  <!-- MODAL AUTH -->
  <div
    v-if="showAuthModal"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white w-96 p-6 rounded shadow-lg relative">
      <!-- CERRAR -->
      <button class="absolute top-2 right-2 text-gray-500" @click="closeModal">
        ✕
      </button>

      <!-- CONTENIDO -->
      <Login v-if="authMode === 'login'" @success="onAuthSuccess" />
      <Register v-else @success="onAuthSuccess" />

      <!-- SWITCH -->
      <div class="text-center mt-4 text-sm text-gray-600">
        <span v-if="authMode === 'login'">
          ¿No tienes cuenta?
          <button
            @click="authMode = 'register'"
            class="text-blue-500 hover:text-blue-600 font-medium ml-1 transition"
          >
            Regístrate aquí
          </button>
        </span>

        <span v-else>
          ¿Ya tienes cuenta?
          <button
            @click="authMode = 'login'"
            class="text-blue-500 hover:text-blue-600 font-medium ml-1 transition"
          >
            Inicia sesión
          </button>
        </span>
      </div>
    </div>
  </div>

  <div
    v-if="store.notification.show"
    :class="[
      'fixed bottom-5 right-5 px-4 py-2 rounded shadow-lg text-white',
      store.notification.type === 'success' ? 'bg-green-500' : 'bg-red-500',
    ]"
  >
    {{ store.notification.message }}
  </div>
</template>

<script setup>
import { onMounted, watch, ref } from "vue";
import Sidebar from "./components/builder/Sidebar.vue";
import Canvas from "./components/builder/Canvas.vue";
import PropertiesPanel from "./components/builder/PropertiesPanel.vue";
import { useBuilderStore } from "./stores/useBuilderStore";
import { useStorage } from "./composables/useStorage";
import { useAuthStore } from "./stores/auth";
import Login from "./components/auth/Login.vue";
import Register from "./components/auth/Register.vue";

const store = useBuilderStore();
const { save } = useStorage();
const authStore = useAuthStore();

const showAuthModal = ref(false);
const authMode = ref("login"); // login | register

const openLogin = () => {
  authMode.value = "login";
  showAuthModal.value = true;
};

const openRegister = () => {
  authMode.value = "register";
  showAuthModal.value = true;
};

const closeModal = () => {
  showAuthModal.value = false;
};

// Cargar datos al iniciar
onMounted(async () => {
  store.load();
  if (authStore.isAuthenticated) {
    await store.loadFromBackend();
  }
});

// Guardar automáticamente cuando cambian los widgets
watch(
  () => store.dashboards,
  () => {
    store.save();
  },
  { deep: true },
);

watch(
  () => authStore.isAuthenticated,
  async (isAuth) => {
    if (isAuth) {
      await store.loadFromBackend();
    }
  },
);

const toggleMode = () => {
  store.isEditing = !store.isEditing;
};

const exportDashboard = () => {
  const data = JSON.stringify(store.widgets);
  navigator.clipboard.writeText(data);
  alert("Dashboard copiado al portapapeles ");
};

const importDashboard = () => {
  const json = prompt("Pega tu JSON aquí:");

  try {
    const parsed = JSON.parse(json.trim());

    if (!Array.isArray(parsed)) {
      alert("Formato inválido ");
      return;
    }

    store.widgets = parsed;
  } catch (e) {
    alert("JSON inválido ");
  }
};

const logout = () => {
  authStore.logout();
};

const onAuthSuccess = () => {
  showAuthModal.value = false;
};

const handleSave = async () => {
  try {
    await store.saveToBackend();
    store.save(); // opcional
  } catch (e) {
    console.error(e);
  }
};
</script>
