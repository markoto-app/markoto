<script setup lang="ts">
import { GRAPH_ENTITY_TYPES, type GraphEntityNode, type GraphEntityType } from '~~/shared/types/graph'
import {
  useEntityDossier,
  useMergeGraphEntities,
  useSplitEntityAlias,
  useUpdateGraphEntity
} from '~/queries/graph'

const props = defineProps<{
  workspaceId: string
  entity: GraphEntityNode
  allEntities: readonly GraphEntityNode[]
  canEdit: boolean
  busyTitle?: string | null
}>()

const emit = defineEmits<{
  close: []
  openDoc: [docId: string]
  createPage: [entity: GraphEntityNode]
  draftPage: [entity: GraphEntityNode]
  mergedInto: [targetEntityId: string]
}>()

const { t } = useI18n()
const { showError } = useErrorHandler()

const { data: dossier } = useEntityDossier(() => props.workspaceId, () => props.entity.entityId)
const { mutateAsync: updateEntity } = useUpdateGraphEntity()
const { mutateAsync: mergeEntities, isLoading: merging } = useMergeGraphEntities()
const { mutateAsync: splitAlias, isLoading: splitting } = useSplitEntityAlias()

const mergeTargetId = ref<string>('')

const typeOptions = computed(() =>
  GRAPH_ENTITY_TYPES.map(type => ({
    label: t(`graph.entityTypes.${type}`),
    value: type
  }))
)

const mergeOptions = computed(() =>
  props.allEntities
    .filter(e => e.entityId !== props.entity.entityId)
    .map(e => ({ label: e.canonicalName, value: e.entityId }))
)

const currentEntity = computed(() => dossier.value?.entity ?? props.entity)

async function onChangeType(nextType: GraphEntityType) {
  if (!props.canEdit) return
  try {
    await updateEntity({
      workspaceId: props.workspaceId,
      entityId: props.entity.entityId,
      canonicalName: currentEntity.value.canonicalName,
      entityType: nextType
    })
  } catch (e) {
    showError('graph.entityUpdateFailed', e)
  }
}

async function onSplitAlias(alias: string) {
  if (!props.canEdit || splitting.value) return
  try {
    await splitAlias({
      workspaceId: props.workspaceId,
      entityId: props.entity.entityId,
      alias
    })
  } catch (e) {
    showError('graph.entityUpdateFailed', e)
  }
}

async function onMerge() {
  if (!props.canEdit || !mergeTargetId.value || merging.value) return
  try {
    const targetId = mergeTargetId.value
    await mergeEntities({
      workspaceId: props.workspaceId,
      sourceEntityId: props.entity.entityId,
      targetEntityId: targetId
    })
    mergeTargetId.value = ''
    emit('mergedInto', `entity:${targetId}`)
  } catch (e) {
    showError('graph.entityUpdateFailed', e)
  }
}
</script>

<template>
  <div
    class="space-y-4"
    data-testid="graph-entity-inspector"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-xs text-muted">
          {{ t(`graph.entityTypes.${currentEntity.entityType}`) }}
        </p>
        <h3 class="font-serif text-base text-default truncate">
          {{ currentEntity.canonicalName }}
        </h3>
      </div>
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        size="xs"
        :aria-label="t('common.close')"
        @click="emit('close')"
      />
    </div>

    <p
      v-if="currentEntity.summary"
      class="text-xs text-muted leading-relaxed"
    >
      {{ currentEntity.summary }}
    </p>

    <!-- Open or create canonical page -->
    <UButton
      v-if="currentEntity.canonicalDocId"
      icon="i-lucide-external-link"
      color="neutral"
      variant="soft"
      size="sm"
      block
      @click="emit('openDoc', currentEntity.canonicalDocId)"
    >
      {{ t('graph.wikilink.openDoc') }}
    </UButton>
    <div
      v-else-if="canEdit"
      class="space-y-1.5"
    >
      <UButton
        color="primary"
        variant="soft"
        size="sm"
        block
        :loading="busyTitle === currentEntity.canonicalName"
        data-testid="entity-draft-page"
        @click="emit('draftPage', currentEntity)"
      >
        <CommonSeal class="size-3.5" />
        {{ t('graph.draftPage') }}
      </UButton>
      <UButton
        icon="i-lucide-file-plus"
        color="neutral"
        variant="soft"
        size="sm"
        block
        :loading="busyTitle === currentEntity.canonicalName"
        data-testid="entity-create-page"
        @click="emit('createPage', currentEntity)"
      >
        {{ t('graph.createPage') }}
      </UButton>
    </div>

    <!-- Category selector (pins override) -->
    <div
      v-if="canEdit"
      class="space-y-1"
    >
      <p class="text-xs font-medium text-muted">
        {{ t('graph.entities.category') }}
      </p>
      <USelectMenu
        :model-value="currentEntity.entityType"
        :items="typeOptions"
        value-key="value"
        size="xs"
        class="w-full"
        @update:model-value="v => onChangeType(v as GraphEntityType)"
      />
    </div>

    <!-- Aliases with Split action -->
    <div
      v-if="currentEntity.aliases.length > 0"
      class="space-y-1"
    >
      <h4 class="text-xs font-medium text-muted">
        {{ t('graph.entities.aliases') }}
      </h4>
      <ul class="space-y-1">
        <li
          v-for="alias in currentEntity.aliases"
          :key="alias"
          class="flex items-center justify-between gap-2 px-2 py-1 rounded bg-default border border-default text-xs"
        >
          <span class="truncate text-default">{{ alias }}</span>
          <UButton
            v-if="canEdit"
            size="xs"
            color="neutral"
            variant="ghost"
            :loading="splitting"
            @click="onSplitAlias(alias)"
          >
            {{ t('graph.entities.split') }}
          </UButton>
        </li>
      </ul>
    </div>

    <!-- Merge into another entity -->
    <div
      v-if="canEdit && mergeOptions.length > 0"
      class="space-y-1.5"
    >
      <p class="text-xs font-medium text-muted">
        {{ t('graph.entities.mergeInto') }}
      </p>
      <div class="flex items-center gap-1.5">
        <USelectMenu
          v-model="mergeTargetId"
          :items="mergeOptions"
          value-key="value"
          :placeholder="t('graph.entities.selectTarget')"
          size="xs"
          class="flex-1 min-w-0"
        />
        <UButton
          size="xs"
          color="neutral"
          variant="soft"
          :disabled="!mergeTargetId"
          :loading="merging"
          @click="onMerge"
        >
          {{ t('graph.entities.merge') }}
        </UButton>
      </div>
    </div>

    <!-- Cross-document mentions -->
    <div
      v-if="dossier && dossier.mentions.length > 0"
      class="space-y-1.5"
    >
      <h4 class="text-xs font-medium text-muted">
        {{ t('graph.inspector.referencedIn', { n: dossier.mentions.length }, dossier.mentions.length) }}
      </h4>
      <ul class="space-y-1.5">
        <li
          v-for="(m, idx) in dossier.mentions"
          :key="`${m.docId}-${idx}`"
          class="p-2 rounded bg-default border border-default space-y-0.5"
        >
          <button
            type="button"
            class="text-left text-xs font-medium text-default hover:underline truncate block w-full"
            @click="emit('openDoc', m.docId)"
          >
            {{ m.docTitle }}
          </button>
          <p
            v-if="m.contextSnippet"
            class="text-[11px] text-muted line-clamp-2"
          >
            {{ m.contextSnippet }}
          </p>
        </li>
      </ul>
    </div>
  </div>
</template>
