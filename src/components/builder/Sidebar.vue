<script setup>
import { ref } from "vue";
import { useBuilderStore } from "../../stores/useBuilderStore";
import VueDraggable from "vuedraggable";

const store = useBuilderStore();

const components = ref([
  { type: "text", label: "Texto" },
  { type: "chart", label: "Gráfica" },
]);

const add = (type) => {
  store.addWidget(type);
};
</script>

<template>
  <div class="w-56 bg-white border-r p-4">
    <h3 class="font-bold mb-4">Widgets</h3>

    <!-- 🔥 BOTONES -->
    <button
      class="mb-2 p-2 bg-blue-500 text-white rounded"
      @click="add('text')"
    >
      Agregar Texto
    </button>

    <button
      class="mb-4 p-2 bg-green-500 text-white rounded"
      @click="add('chart')"
    >
      Agregar Gráfica
    </button>

    <!-- 🔥 DRAG -->
    <VueDraggable
      :list="components"
      :group="{ name: 'widgets', pull: 'clone', put: false }"
      item-key="type"
      :sort="false"
    >
      <template #item="{ element }">
        <div class="p-2 mb-2 bg-gray-100 rounded cursor-move">
          {{ element.label }}
        </div>
      </template>
    </VueDraggable>
  </div>
</template>
