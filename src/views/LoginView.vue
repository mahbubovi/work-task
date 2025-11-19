<template>
  <div
    class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
  >
    <div
      class="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg border border-gray-100 dark:bg-gray-800 dark:border-gray-700"
    >
      <h1 class="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
        Login to <span class="text-blue-600 dark:text-blue-400">Coffee-Shop</span>
      </h1>
      <br /><br />

      <form @submit.prevent="SubmitForm" class="space-y-5">
        <div>
          <label
            for="e-mail"
            class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            E-mail
          </label>
          <FwbInput id="e-mail" type="email" placeholder="Enter E-Mail" v-model="email" />
          <p v-if="EmailError" class="mt-1 text-sm text-red-600 dark:text-red-400">
            {{ emailError }}
          </p>
        </div>

        <div>
          <label
            for="password"
            class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Password
          </label>
          <FwbInput
            id="password"
            type="password"
            placeholder="Enter Password"
            v-model="password"
          />
          <p v-if="PasswordError" class="mt-1 text-sm text-red-600 dark:text-red-400">
            {{ passwordError }}
          </p>
        </div>

        <FwbButton type="Submit" color="blue">Login</FwbButton>
      </form>


      <p class="mt-5 text-sm text-center text-gray-600 dark:text-gray-400">
        DOn't Have an Account?
        <router-link to="/signup" class="text-blue-500 font-semibold hover:underline">
          Signup
        </router-link>

      </p>
    </div>
  </div>
</template>


<script setup>
import { FwbButton, FwbInput } from 'flowbite-vue'
import { useForm, useField } from 'vee-validate'
import *as yup from 'yup'
import { useUserStore } from '../stores/user'

const schema = yup.object({
  email: yup.string().email("Invalid Email").required("Email is required"),
  password: yup.string().min(6, "minimum 6 characters").required("Password is required"),
}) 


const { handleSubmit } = useForm({
  validationSchema: schema,
})

const { value: email, errormessage: emailError } = useField('email')
const { value: password, errormessage: passwordError } = useField('password')

const SubmitForm = handleSubmit(async  (values) => {
  await  UserStore.loginWithEmail(values.email, values.password)
})


</script>

<style scoped>
.login-card {
  animation: fadeIn 0.6s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>