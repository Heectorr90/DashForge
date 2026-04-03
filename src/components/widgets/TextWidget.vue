<template>
  <div
    style="border: 1px solid #ccc; padding: 10px; position: relative"
    @click.self="store.selectWidget(widget.id)"
  >
    <input
      v-model="widget.content"
      :disabled="store.selectedWidgetId !== widget.id"
      @click.stop
      class="w-full border p-2 rounded"
    />
  </div>
</template>

<script setup>
import { useBuilderStore } from "../../stores/useBuilderStore";

const props = defineProps(["widget"]);
const store = useBuilderStore();
</script>
