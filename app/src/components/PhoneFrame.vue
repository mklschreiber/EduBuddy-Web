<script setup lang="ts">
import { computed } from 'vue'
import { screenUrl } from '@/data/content'
import { useTheme } from '@/composables/useTheme'
import type { ScreenId } from '@/types/landing'

const props = withDefaults(
  defineProps<{
    screen: ScreenId
    alt: string
    scale: 'hero' | 'sm' | 'm'
    loading?: 'eager' | 'lazy'
    priority?: boolean
    extraClass?: 'low' | 'second'
  }>(),
  { loading: 'lazy', priority: false, extraClass: undefined },
)

const { theme } = useTheme()
const src = computed(() => screenUrl(props.screen, theme.value))
</script>

<template>
  <div class="ph" :class="[`ph--${scale}`, extraClass]">
    <img
      class="ph-scr"
      :src="src"
      :alt="alt"
      width="580"
      height="1256"
      :loading="loading"
      decoding="async"
      :fetchpriority="priority ? 'high' : undefined"
    />
  </div>
</template>

<style scoped>
.ph {
  --s: 0.62;
  position: relative;
  flex: none;
  padding: 8px;
  border-radius: 40px;
  background: var(--inverse-surface);
  box-shadow: var(--elevation-3);
}

.ph.ph--sm {
  --s: 0.6;
}

.ph.ph--m {
  --s: 0.72;
}

.ph-scr {
  display: block;
  width: calc(390px * var(--s));
  max-width: none;
  height: calc(844px * var(--s));
  border-radius: 32px;
  background: var(--surface);
  object-fit: cover;
}

.ph.ph--hero.low {
  margin-top: 64px;
}

.ph.ph--hero.second {
  margin-left: -28px;
}

.ph.ph--sm.second {
  margin-top: 48px;
  margin-left: -24px;
}

@media (max-width: 1159px) {
  .ph.ph--hero {
    --s: 0.68;
  }
}

@media (max-width: 699px) {
  .ph.ph--hero.second {
    display: none;
  }

  .ph.ph--hero.low {
    margin-top: 0;
  }
}

@media (max-width: 599px) {
  .ph.second {
    display: none;
  }

  .ph.ph--hero,
  .ph.ph--sm {
    --s: 0.74;
  }
}
</style>
