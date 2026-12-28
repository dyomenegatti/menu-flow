<template>
    <div class="base-tabs" :class="`base-tabs--${variant}`">
        <v-tabs
            v-model="activeTab"
            v-bind="$attrs"
            :color="isCustomVariant ? undefined : color"
            :inset="inset"
            :hide-slider="isCustomVariant"
            :height="isCustomVariant ? 'auto' : undefined"
            :class="tabsClass"
        >
            <v-tab
                v-for="item in tabs"
                :key="item.value"
                :value="item.value"
                :disabled="item.disabled"
                :ripple="!isCustomVariant"
            >
                <v-icon
                    v-if="item.icon"
                    :icon="item.icon"
                    size="18"
                    class="base-tabs__icon"
                />

                <span>{{ item.title }}</span>

                <span
                    v-if="hasCount(item)"
                    class="base-tabs__count"
                >
                    {{ item.count }}
                </span>
            </v-tab>
        </v-tabs>

        <v-tabs-window
            v-if="hasPanels"
            v-model="activeTab"
        >
            <v-tabs-window-item
                v-for="item in tabs"
                :key="item.value"
                :value="item.value"
            >
                <slot :name="item.value" />
            </v-tabs-window-item>
        </v-tabs-window>
    </div>
</template>

<script setup>
import { computed, useSlots, watch } from 'vue';

defineOptions({ inheritAttrs: false });

const props = defineProps({
    tabs: {
        type: Array,
        required: true
    },
    variant: {
        type: String,
        default: 'default',
        validator: (value) => ['default', 'segmented', 'pills'].includes(value)
    },
    inset: {
        type: Boolean,
        default: false
    },
    color: {
        type: String,
        default: 'primary'
    },
    tabsClass: {
        type: String,
        default: ''
    }
});

const activeTab = defineModel({ type: [String, Number], default: undefined });

const slots = useSlots();

const isCustomVariant = computed(() => props.variant !== 'default');

const hasPanels = computed(() =>
    props.tabs.some(tab => slots[tab.value])
);

function hasCount(item) {
    return item.count !== undefined && item.count !== null;
}

watch(
    () => props.tabs,
    (newTabs) => {
        if (!newTabs.some(tab => tab.value === activeTab.value)) {
            activeTab.value = newTabs[0]?.value;
        }
    },
    { immediate: true }
);
</script>

<style scoped>
.base-tabs__count {
    font-size: 12px;
    font-weight: 700;
    opacity: 0.7;
}

.base-tabs__icon {
    margin-inline-end: 2px;
}

.base-tabs--segmented :deep(.v-tab),
.base-tabs--pills :deep(.v-tab) {
    min-width: 0;
    height: auto;
    gap: 6px;
    text-transform: none;
    letter-spacing: normal;
    font-size: 14px;
    font-weight: 500;
    color: rgba(var(--v-theme-on-surface), 0.75);
}

.base-tabs--segmented :deep(.v-tab--selected),
.base-tabs--pills :deep(.v-tab--selected) {
    font-weight: 600;
}

.base-tabs--segmented :deep(.base-tabs__count),
.base-tabs--pills :deep(.base-tabs__count) {
    min-width: 20px;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(var(--v-theme-on-surface), 0.08);
    font-size: 11px;
    line-height: 18px;
    text-align: center;
}

.base-tabs--segmented :deep(.v-tab--selected .base-tabs__count) {
    background: rgba(var(--v-theme-primary), 0.14);
    color: rgb(var(--v-theme-primary));
    opacity: 1;
}

.base-tabs--pills :deep(.v-tab--selected .base-tabs__count) {
    background: rgba(255, 255, 255, 0.25);
    color: inherit;
    opacity: 1;
}

.base-tabs--segmented :deep(.v-tab--selected .v-btn__overlay),
.base-tabs--pills :deep(.v-tab--selected .v-btn__overlay) {
    opacity: 0;
}

.base-tabs--segmented :deep(.v-tabs) {
    display: inline-flex;
    max-width: 100%;
    padding: 4px;
    border-radius: 14px;
    background: rgba(var(--v-theme-on-surface), 0.08);
}

.base-tabs--segmented :deep(.v-slide-group__content) {
    gap: 4px;
}

.base-tabs--segmented :deep(.v-tab) {
    padding: 8px 14px;
    border-radius: 10px;
}

.base-tabs--segmented :deep(.v-tab--selected) {
    background: rgb(var(--v-theme-surface));
    color: rgb(var(--v-theme-on-surface));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.base-tabs--pills :deep(.v-slide-group__content) {
    gap: 8px;
}

.base-tabs--pills :deep(.v-tab) {
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid rgba(var(--v-theme-on-surface), 0.12);
    background: rgb(var(--v-theme-surface));
    font-size: 13px;
}

.base-tabs--pills :deep(.v-tab--selected) {
    border-color: rgb(var(--v-theme-primary));
    background: rgb(var(--v-theme-primary));
    color: rgb(var(--v-theme-on-primary));
}
</style>
