<template>
  <div class="container mx-auto px-2">
    <div v-html="announcement" v-if="announcement" />
    <p v-else>{{ t("No announcement right now.") }}</p>
  </div>
</template>

<script lang="ts" setup>
import { ANNOUNCEMENT } from "@/graphql/config";
import { useQuery } from "@vue/apollo-composable";
import { useHead } from "@/utils/head";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import gql from "graphql-tag";

const { result: announcementResult } = useQuery(ANNOUNCEMENT);

const announcement = computed(
  () => announcementResult.value?.config.announcementBody
);

const { t } = useI18n({ useScope: "global" });

useHead({
  title: t("Contribute"),
});
</script>

<style lang="scss" scoped>
:deep(dt) {
  font-weight: bold;
}
</style>
