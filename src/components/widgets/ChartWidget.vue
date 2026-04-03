<template>
  <div
    style="border: 1px solid #ccc; padding: 10px; position: relative"
    @click="store.selectWidget(widget.id)"
  >
    📊 Gráfica (demo)
  </div>
</template>

<script setup>
import { useBuilderStore } from "../../stores/useBuilderStore";

const props = defineProps(["widget"]);
const store = useBuilderStore();

const remove = () => {
  store.removeWidget(props.widget.id);
};
</script>
