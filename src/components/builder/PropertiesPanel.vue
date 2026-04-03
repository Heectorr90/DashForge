<script setup>
import { computed } from "vue";
import { useBuilderStore } from "../../stores/useBuilderStore";

const store = useBuilderStore();

const selectedWidget = computed(() =>
  store.widgets.find((w) => w.id === store.selectedWidgetId),
);
</script>

<template>
  <div class="w-64 bg-white border-l p-4">
    <h3 class="font-bold mb-4">Propiedades</h3>

    <div v-if="selectedWidget">
      <label class="block mb-2">Contenido</label>

      <input
        v-model="selectedWidget.content"
        class="w-full border p-2 rounded"
      />

      <button
        @click="store.removeWidget(selectedWidget.id)"
        class="mt-4 w-full bg-red-500 text-white p-2 rounded"
      >
        Eliminar widget
      </button>
    </div>

    <div v-else class="text-gray-400">Selecciona un widget</div>
  </div>
</template>
