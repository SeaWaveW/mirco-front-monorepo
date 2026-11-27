<template>
    <div class="form-component">

    </div>
</template>

<script lang="ts" setup>
import type { Validate } from './form'

const $props = defineProps({
    model: {
        type: Object,
        default() {
            return {}
        }
    },
    rules: {
        type: Object,
        default() {
            return {}
        }
    },
    inline: Boolean,
    labelPosition: {
        type: String,
        default: 'right'
    },
    labelWidth: String,
    labelSuffix: {
        type: String,
        default: '：'
    },
    hideRequiredAsterisk: Boolean,
    showMessage: {
        type: Boolean,
        default: true
    },
    inlineMessage: Boolean,
    statusIcon: Boolean,
    validateOnRuleChange: {
        type: Boolean,
        default: true
    },
    size: {
        type: String,
        default: 'small'
    },
    disabled: Boolean
})
const $provide = computed(() => {
    return {

    }
})
provide('form', $provide.value)

const validate: Validate = function () {
    const callBack = arguments[0]
    if (!arguments.length) {

    }
    else if (typeof callBack === 'function') {

    }
}

</script>

<style lang="scss" scoped>
.form-component {}
</style>