<script setup lang="ts">
import type { WorkspaceGraphGapsResponse } from '~~/shared/types/graph'

defineProps<{
  gaps: WorkspaceGraphGapsResponse | null | undefined
  loading: boolean
  canEdit: boolean
  busyTitle: string | null
}>()

const emit = defineEmits<{
  openDoc: [docId: string]
  createGhost: [title: string]
  draftGhost: [title: string]
  createEntity: [entityId: string, title: string]
  draftEntity: [entityId: string, title: string]
}>()

const { t } = useI18n()
</script>

<template>
  <div
    class="space-y-4"
    data-testid="graph-gaps-panel"
  >
    <div>
      <h3 class="font-serif text-base text-default">
        {{ t('graph.gaps.title') }}
      </h3>
      <p class="text-xs text-muted mt-0.5">
        {{ t('graph.gaps.subtitle') }}
      </p>
    </div>

    <p
      v-if="loading && !gaps"
      class="text-xs text-muted"
    >
      {{ t('common.loading') }}
    </p>

    <template v-else-if="gaps">
      <p
        v-if="gaps.stats.missingPageCount === 0 && gaps.stats.unmaterializedEntityCount === 0 && gaps.stats.orphanCount === 0 && gaps.stats.clusterCount <= 1"
        class="text-xs text-muted leading-relaxed"
      >
        {{ t('graph.gaps.none') }}
      </p>

      <!-- Missing pages from [[wikilinks]] -->
      <section
        v-if="gaps.missingPages.length > 0"
        class="space-y-1.5"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.gaps.missingPages', { n: gaps.missingPages.length }, gaps.missingPages.length) }}
        </h4>
        <ul class="space-y-1.5">
          <li
            v-for="g in gaps.missingPages"
            :key="g.id"
            class="p-2 rounded bg-default border border-dashed border-default space-y-1.5"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-medium text-default truncate">{{ g.title }}</span>
              <span class="text-[11px] text-muted shrink-0">{{ g.mentionCount }}</span>
            </div>
            <div
              v-if="canEdit"
              class="flex items-center gap-1"
            >
              <UButton
                size="xs"
                color="primary"
                variant="soft"
                :loading="busyTitle === g.title"
                @click="emit('draftGhost', g.title)"
              >
                <CommonSeal class="size-3" />
                {{ t('graph.draftPage') }}
              </UButton>
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                :loading="busyTitle === g.title"
                @click="emit('createGhost', g.title)"
              >
                {{ t('graph.createPage') }}
              </UButton>
            </div>
          </li>
        </ul>
      </section>

      <!-- Entities without a canonical page -->
      <section
        v-if="gaps.unmaterializedEntities.length > 0"
        class="space-y-1.5"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.gaps.unmaterializedEntities', { n: gaps.unmaterializedEntities.length }, gaps.unmaterializedEntities.length) }}
        </h4>
        <ul class="space-y-1.5">
          <li
            v-for="ent in gaps.unmaterializedEntities"
            :key="ent.entityId"
            class="p-2 rounded bg-default border border-default space-y-1.5"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-medium text-default truncate">
                  {{ ent.canonicalName }}
                </p>
                <p class="text-[11px] text-muted">
                  {{ t(`graph.entityTypes.${ent.entityType}`) }}
                </p>
              </div>
              <span class="text-[11px] text-muted shrink-0">{{ ent.mentionCount }}</span>
            </div>
            <div
              v-if="canEdit"
              class="flex items-center gap-1"
            >
              <UButton
                size="xs"
                color="primary"
                variant="soft"
                :loading="busyTitle === ent.canonicalName"
                @click="emit('draftEntity', ent.entityId, ent.canonicalName)"
              >
                <CommonSeal class="size-3" />
                {{ t('graph.draftPage') }}
              </UButton>
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                :loading="busyTitle === ent.canonicalName"
                @click="emit('createEntity', ent.entityId, ent.canonicalName)"
              >
                {{ t('graph.createPage') }}
              </UButton>
            </div>
          </li>
        </ul>
      </section>

      <!-- Orphan documents -->
      <section
        v-if="gaps.orphanDocs.length > 0"
        class="space-y-1"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.gaps.orphans', { n: gaps.orphanDocs.length }, gaps.orphanDocs.length) }}
        </h4>
        <ul class="space-y-0.5">
          <li
            v-for="doc in gaps.orphanDocs"
            :key="doc.docId"
          >
            <button
              type="button"
              class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
              @click="emit('openDoc', doc.docId)"
            >
              {{ doc.title }}
            </button>
          </li>
        </ul>
      </section>

      <!-- Disconnected clusters -->
      <section
        v-if="gaps.clusters.length > 1"
        class="space-y-1"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.gaps.clusters', { n: gaps.clusters.length }, gaps.clusters.length) }}
        </h4>
        <ul class="space-y-1">
          <li
            v-for="cluster in gaps.clusters"
            :key="cluster.index"
            class="p-2 rounded bg-default border border-default text-xs"
          >
            <p class="font-medium text-default">
              {{ t('graph.gaps.clusterLabel', { index: cluster.index, n: cluster.size }, cluster.size) }}
            </p>
            <p class="text-[11px] text-muted truncate mt-0.5">
              {{ cluster.sampleTitles.join(', ') }}
            </p>
          </li>
        </ul>
      </section>
    </template>
  </div>
</template>
