<template>
  <div class="cv-summary">
    <h2>Summary</h2>
    <p>{{ summary }}</p>
    <p
      v-if="coreStack?.length"
      class="core-stack"
    >
      <span class="muted">Core stack:</span>{{ ' ' }}<template
        v-for="(item, idx) in coreStack"
        :key="item"
      >
        <span class="core-stack__item">{{ item }}</span>{{ idx < coreStack.length - 1 ? ' · ' : '' }}
      </template>
    </p>
  </div>
</template>

<script setup lang="ts">
// Why: short “elevator pitch” section at the top of the CV. The core stack sits right
// under it because a reader (and an applicant tracking system) checks it against the
// vacancy first; the full technology list stays further down.
defineProps<{
  summary: string
  coreStack?: readonly string[]
}>()
</script>

<style scoped lang="scss">
.cv-summary {
  p {
    max-width: 75ch;
    margin: 0;
  }

  .core-stack {
    margin-top: var(--space-3);
  }

  // Why: a line may break between items, never inside one ("REST | APIs").
  .core-stack__item {
    white-space: nowrap;
  }
}
</style>
