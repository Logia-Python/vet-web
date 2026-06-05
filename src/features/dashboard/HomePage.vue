<script setup lang="ts">
import { computed } from 'vue'
import BaseCard from '@/shared/components/ui/BaseCard.vue'
import BaseButton from '@/shared/components/ui/BaseButton.vue'
import BaseBadge from '@/shared/components/ui/BaseBadge.vue'
import AppIcon from '@/shared/components/ui/AppIcon.vue'
import StatCard from '@/features/dashboard/components/StatCard.vue'
import AppointmentRow from '@/features/dashboard/components/AppointmentRow.vue'
import { useAuthStore } from '@/features/auth/store'

const authStore = useAuthStore()

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Buenos días'
  if (hour < 18) return 'Buenas tardes'
  return 'Buenas noches'
})

const today = new Date().toLocaleDateString('es-CO', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

const stats = [
  { label: 'Citas hoy',      value: 14, icon: 'calendar',        variant: 'default' as const, trend: '2 pendientes' },
  { label: 'Hospitalizados', value: 3,  icon: 'alert-triangle',  variant: 'warning' as const, trend: '1 crítico' },
  { label: 'Completadas',    value: 8,  icon: 'check-circle',    variant: 'success' as const, trend: 'hasta ahora' },
  { label: 'Pendientes',     value: 6,  icon: 'clock',           variant: 'default' as const },
]

const quickActions = [
  { label: 'Nueva cita',     icon: 'calendar',    name: 'appointments' },
  { label: 'Nuevo paciente', icon: 'paw-print',   name: 'pets' },
  { label: 'Inventario',     icon: 'package',     name: 'inventory' },
  { label: 'Historial',      icon: 'file-text',   name: 'pets' },
]

const upcomingAppointments = [
  {
    id: 'apt-001',
    petName: 'Luna',
    ownerName: 'María García',
    species: 'perro',
    startTime: '10:30',
    endTime: '11:00',
    type: 'Consulta anual',
    status: 'scheduled' as const,
  },
  {
    id: 'apt-002',
    petName: 'Milo',
    ownerName: 'Carlos Ruiz',
    species: 'gato',
    startTime: '11:00',
    endTime: '11:30',
    type: 'Vacuna refuerzo',
    status: 'in-progress' as const,
  },
  {
    id: 'apt-003',
    petName: 'Bella',
    ownerName: 'Ana Torres',
    species: 'perro',
    startTime: '11:30',
    endTime: '12:00',
    type: 'Control post-cirugía',
    status: 'scheduled' as const,
  },
]

const alerts = [
  {
    id: 'alt-001',
    variant: 'warning' as const,
    icon: 'alert-circle',
    title: 'Medicación pendiente',
    description: 'Max necesita Amoxicilina — 14:00 hrs',
  },
  {
    id: 'alt-002',
    variant: 'error' as const,
    icon: 'alert-triangle',
    title: 'Stock bajo',
    description: 'Vacuna anti-rábica: quedan 8 dosis',
  },
  {
    id: 'alt-003',
    variant: 'info' as const,
    icon: 'check-circle',
    title: 'Control programado',
    description: 'Rocky — revisión post-operatoria 16:00',
  },
]

const alertIconColor: Record<string, string> = {
  warning: 'text-amber-600',
  error:   'text-feedback-error',
  info:    'text-primary-600',  // emerald-600 en el nuevo config
}

const hospitalizedPets = [
  { id: 'pet-002', name: 'Max',    species: 'perro', status: 'observation', statusLabel: 'Observación' },
  { id: 'pet-007', name: 'Rocky',  species: 'perro', status: 'stable',      statusLabel: 'Estable' },
  { id: 'pet-010', name: 'Canela', species: 'gato',  status: 'critical',    statusLabel: 'Crítico' },
]

const hospitalizationVariant: Record<string, 'warning' | 'success' | 'error'> = {
  observation: 'warning',
  stable:      'success',
  critical:    'error',
}

const speciesEmoji: Record<string, string> = {
  perro: '🐕',
  gato: '🐈',
  conejo: '🐇',
  ave: '🦜',
  otro: '🐾',
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Greeting -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-heading-lg text-content">
          {{ greeting }}, {{ authStore.currentUser?.name ?? 'Doctor' }} 👋
        </h2>
        <p class="text-body-md capitalize text-content-muted">{{ today }}</p>
      </div>
      <RouterLink :to="{ name: 'appointments' }">
        <BaseButton variant="primary">
          <AppIcon name="plus" size="sm" />
          Nueva cita
        </BaseButton>
      </RouterLink>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        v-for="stat in stats"
        :key="stat.label"
        :label="stat.label"
        :value="stat.value"
        :icon="stat.icon"
        :variant="stat.variant"
        :trend="stat.trend"
      />
    </div>

    <!-- Quick actions -->
    <BaseCard padding="md">
      <p class="mb-4 text-heading-sm text-content">Acciones rápidas</p>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <RouterLink
          v-for="action in quickActions"
          :key="action.label"
          :to="{ name: action.name }"
        >
          <button
            class="flex w-full flex-col items-center gap-2 rounded-xl border border-border p-4 text-center transition-colors hover:bg-zinc-50"
          >
            <div class="rounded-xl bg-primary-50 p-3 text-primary-700">
              <AppIcon :name="action.icon" size="lg" />
            </div>
            <span class="text-body-sm font-medium text-content">{{ action.label }}</span>
          </button>
        </RouterLink>
      </div>
    </BaseCard>

    <!-- Main content grid -->
    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Upcoming appointments -->
      <div class="flex flex-col gap-3 lg:col-span-2">
        <div class="flex items-center justify-between">
          <h3 class="text-heading-sm text-content">Próximas citas</h3>
          <RouterLink :to="{ name: 'appointments' }">
            <BaseButton variant="ghost" size="sm">Ver todas</BaseButton>
          </RouterLink>
        </div>
        <AppointmentRow
          v-for="apt in upcomingAppointments"
          :key="apt.id"
          :appointment="apt"
        />
      </div>

      <!-- Sidebar: alerts + hospitalized -->
      <div class="flex flex-col gap-4">
        <!-- Requires attention -->
        <BaseCard padding="md">
          <p class="mb-3 text-heading-sm text-content">Requiere atención</p>
          <div class="flex flex-col gap-3">
            <div
              v-for="alert in alerts"
              :key="alert.id"
              class="flex items-start gap-3 rounded-lg border border-border p-3"
            >
              <AppIcon :name="alert.icon" size="md" :class="alertIconColor[alert.variant]" />
              <div>
                <p class="text-body-sm font-medium text-content">{{ alert.title }}</p>
                <p class="text-body-sm text-content-muted">{{ alert.description }}</p>
              </div>
            </div>
          </div>
        </BaseCard>

        <!-- Hospitalized -->
        <BaseCard padding="md">
          <p class="mb-3 text-heading-sm text-content">Hospitalizados</p>
          <div class="flex flex-col gap-2">
            <div
              v-for="pet in hospitalizedPets"
              :key="pet.id"
              class="flex items-center justify-between rounded-lg px-2 py-1.5"
            >
              <div class="flex items-center gap-2">
                <span class="text-lg">{{ speciesEmoji[pet.species] ?? '🐾' }}</span>
                <span class="text-body-sm font-medium text-content">{{ pet.name }}</span>
              </div>
              <BaseBadge :variant="hospitalizationVariant[pet.status]">
                {{ pet.statusLabel }}
              </BaseBadge>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>
