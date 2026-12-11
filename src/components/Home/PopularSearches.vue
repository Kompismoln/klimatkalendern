<template>
  <nav
    class="container mx-auto flex flex-wrap items-baseline justify-center gap-2 p-2 text-sm dark:text-slate-300"
    :aria-label="t('Popular searches')"
  >
    <span class="font-semibold">{{ t("Popular searches") }}</span>
    <router-link
      v-for="city of cities"
      :key="city"
      :to="searchLink(city)"
      class="rounded-full border border-slate-300 px-3 py-1 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
    >
      {{ city }}
    </router-link>
  </nav>
</template>

<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import RouteName from "@/router/name";

const cities = ["Malmö", "Stockholm", "Göteborg", "Uppsala", "Gävle"];

const route = useRoute();

const searchLink = (city: string) => ({
  name: RouteName.SEARCH,
  query: { ...route.query, search: city },
});

const { t } = useI18n({ useScope: "global" });
</script>
