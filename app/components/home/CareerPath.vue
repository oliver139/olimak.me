<script setup lang="ts">
interface Job {
  year: number | string
  title: string
  company: string
  description: string
}
const jobs: Job[] = [
  {
    year: '2013',
    title: 'Desktop Publishing Associate',
    company: 'Williams Lea Tag (c/o Morgan Stanley)',
    description: 'Where I built my design sense, still a student',
  },
  {
    year: '2020',
    title: 'Web Developer',
    company: 'Genkiware Limited',
    description: 'Where I confirmed that I am interested in frontend more',
  },
  {
    year: '2022',
    title: 'Frontend Developer',
    company: 'PwC – Digiqal',
    description: 'Where I get familiar with VueJS',
  },
  {
    year: '2023',
    title: 'Frontend Developer (Full Stack Title)',
    company: 'HNH International Limited (Naxos Music Group)',
    description: 'Where I currently work and get familiar with TS',
  },
]
</script>

<template>
  <div id="career-path">
    <dl class="mx-auto max-w-250 space-y-10">
      <div v-for="job in jobs" :key="job.company" class="flex items-center gap-x-20">
        <dt class="font-serif text-6xl">{{ job.year }}</dt>
        <dd>
          <p class="font-serif text-3xl">{{ job.title }}</p>
          <p class="text-xl">{{ job.company }}</p>
          <p class="mt-4 text-2xl">{{ job.description }}</p>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style lang="postcss" scoped>

</style>
