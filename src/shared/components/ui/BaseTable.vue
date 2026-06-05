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
  <div class="overflow-x-auto rounded-xl border border-border">
    <table class="w-full text-body-md text-content">
      <thead class="bg-zinc-50">
        <tr>
          <th
            v-for="header in headers"
            :key="header"
            class="px-4 py-3 text-left text-label text-content-muted uppercase tracking-wide"
          >
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border bg-surface">
        <slot />
      </tbody>
    </table>
  </div>
</template>
