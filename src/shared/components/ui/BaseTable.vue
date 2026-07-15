<script setup lang="ts">
interface Props {
  headers: string[]
  striped?: boolean
}

withDefaults(defineProps<Props>(), {
  striped: false,
})
</script>

<template>
  <div class="ui-table-shell">
    <table class="ui-table">
      <thead>
        <tr>
          <th
            v-for="header in headers"
            :key="header"
          >
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody>
        <slot />
      </tbody>
    </table>
  </div>
</template>
