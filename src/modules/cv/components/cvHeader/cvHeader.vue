<template>
  <div class="cv-header">
    <h1>{{ personal.name }}</h1>
    <p
      v-if="personal.homeSubtitle"
      class="cv-role"
    >
      {{ personal.homeSubtitle }}
    </p>
    <div class="contacts">
      <span>{{ personal.location }}</span>
      <span><a :href="`mailto:${personal.contacts.email}`">{{ personal.contacts.email }}</a></span>
      <span>
        <a
          :href="personal.contacts.linkedin"
          target="_blank"
          rel="me noopener noreferrer"
        >LinkedIn</a>
      </span>
      <span v-if="personal.contacts.github">
        <a
          :href="personal.contacts.github"
          target="_blank"
          rel="me noopener noreferrer"
        >GitHub</a>
      </span>
      <!-- Why: the PDF is the copy people forward; the printed page is that PDF, so the link stays off paper. -->
      <span class="cv-pdf">
        <a href="/cv.pdf">Download PDF</a>
        <template v-if="updatedAt">
          · updated <time :datetime="updatedAt.iso">{{ updatedAt.label }}</time>
        </template>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
// Why: top CV block — name, role and quick contact info, plus the PDF link on screen.
import type {CvUpdatedAt, Personal} from './cvHeader.types'

defineProps<{
  personal: Personal
  updatedAt?: CvUpdatedAt
}>()
</script>

<style scoped lang="scss">
@use './cvHeader.styles.scss';
</style>
