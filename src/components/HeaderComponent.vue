<template>
  <fwb-navbar>
    <template #logo>
      <fwb-navbar-logo alt="Coffee-Shop-Logo" image-url="/Coffee-Shop-Logo.jpg" />
    </template>

    <template #default="{ isShowMenu }">
      <fwb-navbar-collapse :is-show-menu="isShowMenu">
        <router-link to="/about">About</router-link>
        <router-link to="/categories">Category</router-link>
        <router-link to="/products">Product</router-link>
        <router-link to="/cart">Cart</router-link>
      </fwb-navbar-collapse>
    </template>
  </fwb-navbar>
</template>

<script setup>
import { FwbNavbar, FwbNavbarCollapse, FwbNavbarLogo } from 'flowbite-vue'
</script>
