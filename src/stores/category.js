import { ref } from "vue";
import { defineStore } from "pinia";

export const useCategoryStore = defineStore("category", () => {

  const categories = ref([]);


  function addCategory(name) {
    categories.value.push(name);
  }

  function deleteCategory(index) {
    categories.value.splice(index, 1);
  }

  return {
    categories,
    addCategory,
    deleteCategory
  };
});
