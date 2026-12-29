<script setup lang="ts">
defineProps<{index:number}>()
</script>

<template>
  <svg viewBox="0 0 320 150" fill="none" stroke="currentColor" stroke-linecap="round"
       stroke-linejoin="round" stroke-width="2.4" aria-hidden="true">
    <defs>
      <pattern :id="'grid'+index" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r="1" stroke="none" fill="currentColor" opacity=".18"/>
      </pattern>
    </defs>
    <rect width="320" height="150" stroke="none" :fill="'url(#grid'+index+')'"/>
    <g v-if="index===0">
      <rect x="49" y="49" width="67" height="54" rx="10" fill="white"/>
      <rect x="204" y="49" width="67" height="54" rx="10" fill="white"/>
      <path d="M65 66l11 10-11 10m17 0h15M226 66q-6 0-6 5t-4 5q4 0 4 5t6 5m23-20q6 0 6 5t4 5q-4 0-4 5t-6 5"/>
      <path d="M129 63h61l-7-7m7 7-7 7m7 18h-61l7 7m-7-7 7-7"/>
      <circle cx="238" cy="76" r="4" fill="currentColor"/>
    </g>
    <g v-else-if="index===1">
      <rect x="77" y="29" width="154" height="94" rx="9" fill="white"/>
      <path d="M78 49h152m-139-10h1m8 0h1m8 0h1m-11 28h48m-48 15h34m-34 15h42" />
      <rect x="168" y="62" width="74" height="36" rx="7" fill="currentColor" fill-opacity=".14"/>
      <path d="M181 80l5 5 11-12m17 12 6 31 6-11 13-4z" fill="white"/>
    </g>
    <g v-else>
      <rect x="90" y="25" width="159" height="89" rx="10" fill="currentColor" fill-opacity=".15"/>
      <rect x="72" y="37" width="159" height="89" rx="10" fill="white"/>
      <path d="M142 57v35l29-17z" fill="currentColor" />
      <path d="M88 109h127" opacity=".35"/><path d="M88 109h47"/>
      <circle cx="135" cy="109" r="3.5" fill="currentColor"/>
    </g>
  </svg>
</template>
