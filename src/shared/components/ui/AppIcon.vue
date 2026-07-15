<script setup lang="ts">
type IconSize = 'xs' | 'sm' | 'md' | 'lg'

interface Props {
  name: string
  size?: IconSize
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const sizeClasses: Record<IconSize, string> = {
  xs: 'w-3.5 h-3.5',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
}

// Lucide icon paths (24×24 viewBox, stroke-based)
const paths: Record<string, string> = {
  home: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  calendar:
    'M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'paw-print':
    'M11 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M5.5 9a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z M15.5 9a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z M2.5 14a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z M18.5 14a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z M12 13c-2.5 0-5 2-5 5 0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2 0-3-2.5-5-5-5z',
  package:
    'M16.5 9.4l-9-5.19 M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12',
  search: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  bell: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  plus: 'M12 5v14 M5 12h14',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-right': 'M9 18l6-6-6-6',
  x: 'M18 6 6 18 M6 6l12 12',
  'loader-2': 'M21 12a9 9 0 1 1-6.219-8.56',
  'alert-circle': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 8v4 M12 16h.01',
  'check-circle': 'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  'trash-2':
    'M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M10 11v6 M14 11v6',
  'log-out': 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9',
  'alert-triangle':
    'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  'clipboard-list':
    'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2 M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2 M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2 M9 12h6 M9 16h4',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  edit: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  'more-vertical': 'M12 5h.01 M12 12h.01 M12 19h.01',
  'file-text':
    'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
  'circle-x': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M15 9l-6 6 M9 9l6 6',
  stethoscope:
    'M6 2v6a4 4 0 0 0 8 0V2 M4 2h4 M12 2h4 M14 8a4 4 0 0 0 8 0 M18 12v3a5 5 0 0 1-10 0v-1',
  syringe:
    'M18 2l4 4 M17 7l-2-2 M19 5L8 16l-4 1 1-4L16 2 M6 14l4 4 M14 8l2 2 M3 21l4-4',
  scissors:
    'M4 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M4 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M20 4L8.5 15.5 M8.5 8.5L20 20',
  pill:
    'M10.5 20.5l10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7z M8.5 8.5l7 7',
  microscope:
    'M6 18h8 M3 22h18 M14 22a7 7 0 0 0 7-7 M6 18a3 3 0 0 1 0-6l5-5 M9 3l6 6 M10 2l7 7 M12 12l4-4',
  siren:
    'M7 18v-6a5 5 0 0 1 10 0v6 M5 18h14 M6 22h12 M12 2v3 M4.2 4.2l2.1 2.1 M19.8 4.2l-2.1 2.1',
}

const path = paths[props.name]
</script>

<template>
  <svg
    v-if="path"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    :class="sizeClasses[props.size]"
  >
    <path v-for="(d, i) in path.split(' M ').map((s, idx) => (idx === 0 ? s : 'M ' + s))" :key="i" :d="d" />
  </svg>
</template>
