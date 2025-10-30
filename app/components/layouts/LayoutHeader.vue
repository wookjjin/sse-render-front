<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = ref<NavigationMenuItem[][]>([
  [
    {
      label: 'Components',
      icon: 'i-lucide-box',
      to: '/components',
      active: route.path.startsWith('/components/'),
    },
  ],
  [
    {
      label: 'GitHub',
      icon: 'i-simple-icons-github',
      to: 'https://github.com/wookjjin/sse-render-front',
      target: '_blank',
    },
    {
      label: 'Help',
      icon: 'i-lucide-circle-help',
      disabled: true,
    },
  ],
])
</script>

<template>
  <UHeader>
    <template #title>
      <UIcon
        name="i-lucide-cherry"
        class="size-8 text-muted"
      />
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <ColorMode />

      <UTooltip
        text="Open on GitHub"
      >
        <!-- :kbds="['meta', 'G']" -->
        <UiButton
          color="neutral"
          variant="ghost"
          to="https://github.com/wookjjin/framework-nuxt"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
        />
      </UTooltip>
    </template>
  </UHeader>
</template>

<style></style>
