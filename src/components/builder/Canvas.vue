<script setup>
import VueDraggable from "vuedraggable";
import { useBuilderStore } from "../../stores/useBuilderStore";
import TextWidget from "../widgets/TextWidget.vue";
import ChartWidget from "../widgets/ChartWidget.vue";
import { computed } from "vue";

const displayName = computed(() => {
  const id = store.currentDashboardId;
  const name = store.dashboardNames[id];

  return name && name.trim() !== "" ? name : `Nuevo dashboard ${id}`;
});

const store = useBuilderStore();

const componentMap = {
  text: TextWidget,
  chart: ChartWidget,
};

const onAdd = (event) => {
  // SOLO si viene del sidebar (no reorden interno)
  if (event.from !== event.to) {
    const item = event.item.__draggable_context.element;

    store.widgets[event.newIndex] = {
      id: Date.now(),
      type: item.type,
      content: item.type === "text" ? "Nuevo texto" : "Gráfica",
    };
  }
};
</script>

<template>
  <div class="flex-1 p-6 bg-gray-100">
    <div class="bg-white p-4 rounded shadow min-h-full">
      <div style="text-align: center; margin-bottom: 15px">
        <input
          :value="displayName"
          @input="
            store.dashboardNames[store.currentDashboardId] = $event.target.value
          "
          style="
            font-size: 20px;
            font-weight: bold;
            text-align: center;
            border: none;
            border-bottom: 1px solid #ccc;
            outline: none;
            background: transparent;
          "
        />
      </div>
      <VueDraggable
        :list="store.dashboards[store.currentDashboardId]"
        v-model="store.widgets"
        :group="'widgets'"
        item-key="id"
        animation="200"
        ghost-class="bg-blue-100"
        chosen-class="scale-105"
        @add="onAdd"
      >
        <template #item="{ element }">
          <div
            class="mb-3 p-3 border rounded bg-white cursor-pointer transition"
            :class="{
              'border-blue-500 shadow-lg':
                store.selectedWidgetId === element.id,
              'hover:border-gray-400': store.selectedWidgetId !== element.id,
            }"
            @click="store.selectWidget(element.id)"
          >
            <component :is="componentMap[element.type]" :widget="element" />
          </div>
        </template>
      </VueDraggable>
    </div>
  </div>
</template>
