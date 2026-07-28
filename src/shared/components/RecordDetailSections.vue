<script setup lang="ts">
import type { DetailSection } from '@/shared/types/detailSections'

interface Props {
  sections: DetailSection[]
}

defineProps<Props>()
</script>

<template>
  <div class="flex flex-col gap-4">
    <section v-for="section in sections" :key="section.title" class="flex flex-col gap-2">
      <h4 class="text-label text-content">{{ section.title }}</h4>

      <dl class="grid gap-3 sm:grid-cols-2">
        <div v-for="item in section.items" :key="`${section.title}-${item.label}`">
          <dt class="text-label text-content-muted">{{ item.label }}</dt>
          <dd class="break-words text-body-sm text-content">{{ item.value }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>
