<script setup>
import { useField, useForm } from "vee-validate";
import * as yup from "yup"
import { ref } from "vue"

const { handleSubmit } = useForm();
const { value: newCategory, errorMessage } = useField(
  "newCategory",
  yup.string().required("Category name is required").min(3)
);

const categories = ref([]);

const onSubmit = handleSubmit(() => {
  categories.value.push(newCategory.value);
  newCategory.value = "";
});
</script>

<template>
  <form @submit.prevent="onSubmit">
    <input
      v-model="newCategory"
      type="text"
      placeholder="Enter category name"
      class="border rounded-lg px-3 py-2"
    />
    <span>{{ errorMessage }}</span>
    <button type="submit"> Add</button>
  </form>
</template>