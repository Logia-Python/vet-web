# Estándares de Desarrollo — Vue 3 + TypeScript + Tailwind CSS

> Este documento define las reglas del juego. Si vas a vibecoder este proyecto, primero léete esto. El objetivo es que el código de todos se vea como si lo hubiera escrito una sola persona.

---

## Tabla de Contenidos

1. [Stack y Versiones](#1-stack-y-versiones)
2. [Estructura de Carpetas](#2-estructura-de-carpetas)
3. [Convenciones de Nomenclatura](#3-convenciones-de-nomenclatura)
4. [Sistema de Diseño y Tokens](#4-sistema-de-diseño-y-tokens)
5. [Componentes UI Base](#5-componentes-ui-base)
6. [Componentes Vue](#6-componentes-vue)
7. [TypeScript](#7-typescript)
8. [Estado Global (Pinia)](#8-estado-global-pinia)
9. [Routing](#9-routing)
10. [Reglas de Tailwind](#10-reglas-de-tailwind)
11. [Accesibilidad](#11-accesibilidad)
12. [Testing](#12-testing)
13. [Git y PR Workflow](#13-git-y-pr-workflow)
14. [Checklist antes de hacer PR](#14-checklist-antes-de-hacer-pr)

---

## 1. Stack y Versiones

| Tecnología | Versión mínima | Notas |
|---|---|---|
| Vue | 3.4+ | Composition API únicamente |
| TypeScript | 5.x | Strict mode activado |
| Tailwind CSS | 3.4+ | Config centralizada, sin valores quemados |
| Vite | 5.x | Bundler por defecto |
| Pinia | 2.x | Manejo de estado |
| Vue Router | 4.x | |
| VueUse | 10.x | Composables utilitarios |

---

## 2. Estructura de Carpetas

```
src/
├── assets/                       # Imágenes, fuentes, íconos estáticos
├── features/
│   ├── auth/                     # Feature de autenticación
│   │   ├── components/           # Componentes exclusivos de auth
│   │   ├── AuthLayout.vue
│   │   ├── LoginPage.vue
│   │   ├── store.ts              # useAuthStore
│   │   └── types.ts              # User, UserRole
│   └── [feature]/                # Cada dominio como carpeta propia
│       ├── components/
│       ├── [Feature]Page.vue
│       ├── store.ts
│       └── types.ts
├── shared/
│   ├── components/
│   │   └── ui/                   # Componentes base reutilizables (Button, Card, Modal…)
│   ├── composables/              # Lógica reutilizable (useModal, etc.)
│   ├── layouts/                  # Layouts transversales (DefaultLayout)
│   ├── types/                    # Tipos globales (router meta, etc.)
│   ├── utils/                    # Funciones helper puras
│   └── NotFoundPage.vue
├── router/
│   └── index.ts
├── App.vue
└── main.ts
```

**Reglas:**
- Cada feature es autónoma: sus páginas, store, tipos y componentes propios viven juntos.
- `shared/` solo contiene código que usan dos o más features distintas.
- Los componentes de `shared/components/ui/` no deben importar desde stores ni hacer llamadas a APIs.
- Las páginas orquestan; los componentes presentan.

---

## 3. Convenciones de Nomenclatura

### Archivos y Carpetas

| Tipo | Convención | Ejemplo |
|---|---|---|
| Componentes Vue | PascalCase | `UserCard.vue`, `BaseButton.vue` |
| Composables | camelCase con `use` | `useAuth.ts`, `useModal.ts` |
| Stores | camelCase con `use` + `Store` | `useUserStore.ts` |
| Páginas | PascalCase con sufijo `Page` | `DashboardPage.vue` |
| Layouts | PascalCase con sufijo `Layout` | `DefaultLayout.vue` |
| Tipos/Interfaces | PascalCase | `UserProfile.ts`, `ApiResponse.ts` |
| Utils | camelCase | `formatDate.ts`, `parseError.ts` |

### Código

```ts
// Interfaces: PascalCase con prefijo I (opcional, pero consistente en todo el proyecto)
interface UserProfile { ... }

// Types alias: PascalCase
type ButtonVariant = 'primary' | 'secondary' | 'ghost'

// Constantes globales: SCREAMING_SNAKE_CASE
const MAX_RETRIES = 3

// Variables y funciones: camelCase
const isLoading = ref(false)
function handleSubmit() { ... }

// Componentes en templates: PascalCase
<UserCard />
<BaseButton />
```

---

## 4. Sistema de Diseño y Tokens

### ❌ Prohibido — Valores quemados

```html
<!-- MAL: valores hardcoded -->
<div class="text-[#3B82F6] bg-[#1E293B] p-[14px] font-[600]">
  Texto
</div>
```

### ✅ Correcto — Usar el sistema de tokens

Todos los colores, espaciados, tipografías y radios viven en `tailwind.config.ts`. **Nunca** uses valores arbitrarios con `[]` para propiedades de diseño (color, spacing, font-size, border-radius).

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted:   '#f8fafc',
          subtle:  '#f1f5f9',
        },
        border: {
          DEFAULT: '#e2e8f0',
          strong:  '#cbd5e1',
        },
        content: {
          DEFAULT:  '#0f172a',
          muted:    '#64748b',
          inverted: '#ffffff',
        },
        feedback: {
          success: '#22c55e',
          warning: '#f59e0b',
          error:   '#ef4444',
          info:    '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        // Escala tipográfica del sistema
        'display-lg': ['3rem',    { lineHeight: '1.1', fontWeight: '700' }],
        'display-sm': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-lg': ['1.5rem',  { lineHeight: '1.3', fontWeight: '600' }],
        'heading-md': ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-sm': ['1rem',    { lineHeight: '1.5', fontWeight: '600' }],
        'body-lg':    ['1rem',    { lineHeight: '1.6' }],
        'body-md':    ['0.875rem',{ lineHeight: '1.6' }],
        'body-sm':    ['0.75rem', { lineHeight: '1.5' }],
        'label':      ['0.75rem', { lineHeight: '1', fontWeight: '500', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        sm:   '0.25rem',
        md:   '0.375rem',
        lg:   '0.5rem',
        xl:   '0.75rem',
        '2xl':'1rem',
        full: '9999px',
      },
      spacing: {
        // Si necesitas valores fuera de la escala default de Tailwind, agrégalos aquí
        18: '4.5rem',
        22: '5.5rem',
      },
      boxShadow: {
        sm:  '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md:  '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
        lg:  '0 10px 15px -3px rgb(0 0 0 / 0.07), 0 4px 6px -4px rgb(0 0 0 / 0.05)',
        xl:  '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
} satisfies Config
```

**Si un valor no existe en el sistema, primero pregunta si debería agregarse al config — no lo quemes en el template.**

---

## 5. Componentes UI Base

Todo lo que sea UI genérico vive en `src/components/ui/`. La regla es simple: **antes de crear estilos inline o clases ad-hoc, busca si ya existe un componente base. Si no existe, créalo ahí.**

### BaseButton

```vue
<!-- src/components/ui/BaseButton.vue -->
<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size    = 'sm' | 'md' | 'lg'

interface Props {
  variant?: Variant
  size?:    Size
  loading?: boolean
  disabled?: boolean
  type?:    'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  variant:  'primary',
  size:     'md',
  loading:  false,
  disabled: false,
  type:     'button',
})

const variantClasses: Record<Variant, string> = {
  primary:   'bg-primary-600 text-content-inverted hover:bg-primary-700 focus-visible:ring-primary-500',
  secondary: 'bg-surface-subtle text-content border border-border hover:bg-surface-muted focus-visible:ring-primary-500',
  ghost:     'text-content hover:bg-surface-subtle focus-visible:ring-primary-500',
  danger:    'bg-feedback-error text-content-inverted hover:opacity-90 focus-visible:ring-feedback-error',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8  px-3 text-body-sm gap-1.5',
  md: 'h-10 px-4 text-body-md gap-2',
  lg: 'h-12 px-6 text-body-lg gap-2.5',
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center rounded-md font-medium',
      'transition-colors duration-150',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      variantClasses[variant],
      sizeClasses[size],
    ]"
  >
    <span v-if="loading" class="i-lucide-loader-2 animate-spin" aria-hidden="true" />
    <slot />
  </button>
</template>
```

### BaseCard

```vue
<!-- src/components/ui/BaseCard.vue -->
<script setup lang="ts">
type Padding = 'none' | 'sm' | 'md' | 'lg'

interface Props {
  padding?: Padding
  bordered?: boolean
  hoverable?: boolean
}

withDefaults(defineProps<Props>(), {
  padding:   'md',
  bordered:  true,
  hoverable: false,
})

const paddingClasses: Record<Padding, string> = {
  none: '',
  sm:   'p-4',
  md:   'p-6',
  lg:   'p-8',
}
</script>

<template>
  <div
    :class="[
      'bg-surface rounded-xl',
      bordered  && 'border border-border',
      hoverable && 'transition-shadow duration-200 hover:shadow-md cursor-pointer',
      paddingClasses[padding],
    ]"
  >
    <slot />
  </div>
</template>
```

### BaseModal

```vue
<!-- src/components/ui/BaseModal.vue -->
<script setup lang="ts">
interface Props {
  modelValue: boolean
  title?:     string
  size?:      'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
}

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="close"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" />

        <!-- Panel -->
        <div
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? 'modal-title' : undefined"
          :class="['relative w-full bg-surface rounded-2xl shadow-xl', sizeClasses[size]]"
        >
          <!-- Header -->
          <div v-if="title || $slots.header" class="flex items-center justify-between p-6 border-b border-border">
            <slot name="header">
              <h2 id="modal-title" class="text-heading-md text-content">{{ title }}</h2>
            </slot>
            <button
              class="text-content-muted hover:text-content transition-colors"
              aria-label="Cerrar modal"
              @click="close"
            >
              <span class="i-lucide-x w-5 h-5" />
            </button>
          </div>

          <!-- Body -->
          <div class="p-6">
            <slot />
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" class="flex justify-end gap-3 p-6 border-t border-border">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to       { opacity: 0; }
</style>
```

### BaseTabs

```vue
<!-- src/components/ui/BaseTabs.vue -->
<script setup lang="ts">
interface Tab {
  key:      string
  label:    string
  disabled?: boolean
}

interface Props {
  modelValue: string
  tabs:       Tab[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [key: string]
}>()
</script>

<template>
  <div>
    <!-- Tab list -->
    <div role="tablist" class="flex gap-1 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        role="tab"
        :aria-selected="modelValue === tab.key"
        :disabled="tab.disabled"
        :class="[
          'px-4 py-2.5 text-body-md font-medium rounded-t-md -mb-px transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
          'disabled:opacity-40 disabled:pointer-events-none',
          modelValue === tab.key
            ? 'border-b-2 border-primary-600 text-primary-600'
            : 'text-content-muted hover:text-content',
        ]"
        @click="emit('update:modelValue', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tab panels -->
    <div role="tabpanel" class="pt-4">
      <slot :active="modelValue" />
    </div>
  </div>
</template>
```

### BaseBadge

```vue
<!-- src/components/ui/BaseBadge.vue -->
<script setup lang="ts">
type Variant = 'default' | 'success' | 'warning' | 'error' | 'info'

interface Props {
  variant?: Variant
}

withDefaults(defineProps<Props>(), { variant: 'default' })

const classes: Record<Variant, string> = {
  default: 'bg-surface-subtle  text-content-muted',
  success: 'bg-green-50  text-green-700',
  warning: 'bg-amber-50  text-amber-700',
  error:   'bg-red-50    text-feedback-error',
  info:    'bg-blue-50   text-primary-600',
}
</script>

<template>
  <span :class="['inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-label font-medium', classes[variant]]">
    <slot />
  </span>
</template>
```

### BaseInput

```vue
<!-- src/components/ui/BaseInput.vue -->
<script setup lang="ts">
interface Props {
  modelValue:  string | number
  label?:      string
  placeholder?: string
  error?:      string
  hint?:       string
  disabled?:   boolean
  type?:       string
}

withDefaults(defineProps<Props>(), {
  type:     'text',
  disabled: false,
})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-label text-content">{{ label }}</label>

    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[
        'w-full h-10 px-3 rounded-md text-body-md text-content bg-surface',
        'border transition-colors duration-150',
        'placeholder:text-content-muted',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        error ? 'border-feedback-error' : 'border-border hover:border-border-strong',
      ]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />

    <p v-if="error" class="text-body-sm text-feedback-error">{{ error }}</p>
    <p v-else-if="hint" class="text-body-sm text-content-muted">{{ hint }}</p>
  </div>
</template>
```

---

## 6. Componentes Vue

### Estructura obligatoria de un SFC

```vue
<script setup lang="ts">
// 1. Imports externos
import { ref, computed } from 'vue'
import { useRouter }     from 'vue-router'

// 2. Imports internos (stores, composables, componentes, tipos)
import { useUserStore } from '@/features/user/store'
import BaseButton       from '@/shared/components/ui/BaseButton.vue'
import type { User }    from '@/features/user/types'

// 3. Props y emits
interface Props {
  userId: string
  editable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  editable: false,
})

const emit = defineEmits<{
  updated: [user: User]
  deleted: [id: string]
}>()

// 4. Composables y stores
const router    = useRouter()
const userStore = useUserStore()

// 5. Estado local reactivo
const isLoading = ref(false)
const formData  = ref({ name: '', email: '' })

// 6. Computed
const fullName = computed(() => `${formData.value.name}`)

// 7. Funciones / handlers
async function handleSave() {
  isLoading.value = true
  try {
    // lógica
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <!-- Siempre un único elemento raíz o Fragment con comentario -->
  <div class="...">
    <!-- contenido -->
  </div>
</template>
```

### Reglas de componentes

- **Un componente = un archivo**. Si supera ~200 líneas, considerar dividirlo.
- **Props explícitas con tipos**. Nunca `defineProps(['id', 'name'])` sin tipos.
- **Emits declarados**. Siempre definir los emits con su tipo.
- **No lógica de negocio compleja en el template**. Si hace más de una operación, sácala a un `computed` o función.
- **No acceder a stores directamente desde componentes `ui/`**. Esos son agnósticos al dominio.
- **Usar `v-bind` con objeto para múltiples props dinámicas** en lugar de repetir props.

---

## 7. TypeScript

### Activar strict mode

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

### Tipos globales en `src/types/`

```ts
// src/features/user/types.ts
export interface User {
  id:        string
  name:      string
  email:     string
  role:      UserRole
  createdAt: string
}

export type UserRole = 'admin' | 'editor' | 'viewer'
```

### Reglas TypeScript

- **No `any`**. Si no sabes el tipo, usa `unknown` y refínalo.
- **No casting con `as` salvo situaciones inevitables** (ej: event targets), y siempre con comentario.
- **Tipos de retorno explícitos en funciones no triviales**.
- **Usar tipos de utilidad de TS**: `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`.
- **Discriminated unions para estados complejos**:

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error';   error: string }
```

---

## 8. Estado Global (Pinia)

```ts
// src/features/user/store.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from './types'

export const useUserStore = defineStore('user', () => {
  // State
  const currentUser = ref<User | null>(null)
  const isLoading   = ref(false)

  // Getters
  const isAuthenticated = computed(() => currentUser.value !== null)
  const isAdmin         = computed(() => currentUser.value?.role === 'admin')

  // Actions
  async function fetchUser(id: string) {
    isLoading.value = true
    try {
      // llamada a API
    } finally {
      isLoading.value = false
    }
  }

  function clear() {
    currentUser.value = null
  }

  return { currentUser, isLoading, isAuthenticated, isAdmin, fetchUser, clear }
})
```

**Reglas:**
- Un store por dominio (no un store gigante `useAppStore`).
- Usar el **Setup Store syntax** (como arriba), no el Options Store.
- Los stores no llaman directamente a componentes ni al router (usar composables para eso).
- Las páginas son las que despachan acciones; los componentes presentan lo que reciben por props.

---

## 9. Routing

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path:      '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        {
          path:      '',
          name:      'home',
          component: () => import('@/pages/HomePage.vue'),
          meta: { requiresAuth: true },
        },
        {
          path:      'users/:id',
          name:      'user-detail',
          component: () => import('@/pages/UserDetailPage.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },
    {
      path:      '/login',
      name:      'login',
      component: () => import('@/pages/LoginPage.vue'),
    },
  ],
})
```

**Reglas:**
- Lazy loading en todas las páginas (imports dinámicos).
- Las rutas tienen `name` siempre (navegar por nombre, no por path string).
- Usar `meta` para flags de autenticación y permisos.
- Guard global centralizado en el router, no en cada componente.

---

## 10. Reglas de Tailwind

### Lo que SÍ puedes hacer

```html
<!-- Usar clases del sistema de tokens -->
<div class="bg-surface border border-border rounded-xl p-6 shadow-md">
  <h2 class="text-heading-md text-content">Título</h2>
  <p class="text-body-md text-content-muted">Descripción</p>
</div>
```

### Lo que NO puedes hacer

```html
<!-- ❌ Colores arbitrarios -->
<div class="bg-[#1a1a2e] text-[#e94560]">...</div>

<!-- ❌ Espaciados arbitrarios (salvo píxeles muy específicos de layout) -->
<div class="mt-[13px] px-[22px]">...</div>

<!-- ❌ Tamaños de fuente arbitrarios -->
<p class="text-[15px]">...</p>

<!-- ❌ Breakpoints arbitrarios -->
<div class="[@media(min-width:900px)]:flex">...</div>
```

### Orden de clases

Seguir el orden recomendado por Prettier + Tailwind plugin:
1. Layout (display, position, z-index)
2. Box model (width, height, padding, margin)
3. Typography (font, text)
4. Visual (background, border, shadow, opacity)
5. Interactivo (cursor, transition)
6. Estados (hover:, focus:, disabled:)
7. Responsive (sm:, md:, lg:)

**Instalar el plugin:** `prettier-plugin-tailwindcss` para orden automático.

---

## 11. Accesibilidad

- Usar elementos semánticos (`<button>`, `<nav>`, `<main>`, `<header>`, no todo `<div>`).
- Todo elemento interactivo tiene `:focus-visible` estilizado (ya incluido en los componentes base).
- Imágenes con `alt` siempre. Si es decorativa, `alt=""`.
- Modales con `role="dialog"` y `aria-modal="true"`.
- Iconos decorativos con `aria-hidden="true"`.
- Contraste mínimo AA (4.5:1 para texto normal, 3:1 para texto grande).

---

## 12. Testing

- **Unit tests**: Vitest para composables, utils y stores.
- **Component tests**: Vue Test Utils + Vitest para componentes UI base.
- **E2E**: Playwright para flujos críticos.

```
tests/
├── unit/
│   ├── composables/
│   └── utils/
├── components/
│   └── ui/
└── e2e/
```

Regla mínima: **todo componente en `ui/` debe tener al menos un test de renderizado básico**.

---

## 13. Git y PR Workflow

### Ramas

```
main          ← producción, protegida
develop       ← rama de integración
feature/[descripcion-corta]
fix/[descripcion-corta]
chore/[descripcion-corta]
```

### Commits (Conventional Commits)

```
feat:     nueva funcionalidad
fix:      corrección de bug
chore:    cambios de configuración, deps
refactor: refactoring sin cambio de comportamiento
style:    cambios de formato/linting
test:     añadir o modificar tests
docs:     documentación
```

Ejemplos:
```
feat: add BaseModal component with teleport support
fix: correct button disabled state not blocking clicks
chore: add prettier-plugin-tailwindcss
```

### PRs

- Título en formato Conventional Commits.
- Descripción breve: qué cambia y por qué.
- Screenshots o videos si hay cambios visuales.
- Al menos 1 reviewer.
- No hacer merge si hay conflictos sin resolver o CI rojo.

---

## 14. Checklist antes de hacer PR

```
[ ] No hay valores de color/spacing quemados en templates
[ ] Se usaron componentes base (Button, Card, Modal, Tabs) en lugar de markup ad-hoc
[ ] TypeScript sin errores (tsc --noEmit pasa limpio)
[ ] No hay ningún `any` sin justificación comentada
[ ] Props y emits tipados explícitamente
[ ] Componentes nuevos en ui/ tienen test básico
[ ] Clases de Tailwind en orden (prettier formateó el archivo)
[ ] No hay console.log ni código comentado sin propósito
[ ] Nombres de archivos y variables siguen las convenciones del doc
[ ] Si hay nueva ruta, tiene lazy loading y meta apropiado
```

---

> **TL;DR:** Tokens en el config, componentes en `ui/`, tipos explícitos en TypeScript, stores por dominio, commits semánticos. Si algo no está aquí y tienes duda, pregunta antes de inventar — es más fácil alinear antes que refactorizar después.
