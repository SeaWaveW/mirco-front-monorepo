<template>
    <div class="form-item-component">
        <div class="form-item__label">
            <template v-if="$slots.label">
                <slot name="label" />
            </template>
            <template v-else>
                {{ $props.label }}
            </template>
        </div>
        <div class="form-item__content">
            <slot />
            <div class="form-item__error" v-if="showMessage">
                <template v-if="$slots.error">
                    <slot name="error" v-bind="{ error: $props.error }" />
                </template>
                <template v-else>
                    {{ errorText }}
                </template>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
const $slots = useSlots()
const $props = defineProps({
    /** 表单域 model 字段，在使用 validate、resetFields 方法的情况下，该属性是必填的 */
    prop: String,
    /** 标签文本 */
    label: String,
    /** 表单域标签的的宽度，例如 '50px'。支持 auto */
    labelWidth: String,
    /** 是否必填，如不设置，则会根据校验规则自动生成 */
    required: Boolean,
    /** 表单验证规则 */
    rules: [Array, Object],
    /** 表单域验证错误信息, 设置该值会使表单验证状态变为error，并显示该错误信息 */
    error: String,
    /** 是否显示校验错误信息 */
    showMessage: {
        type: Boolean,
        default: true
    },
    /** 以行内形式展示校验信息 */
    inlineMessage: Boolean,
    /** 用于控制该表单域下组件的尺寸 */
    size: String
})
/** 错误消息文字  */
const errorText = ref('')

</script>

<style lang="scss" scoped>
.form-item-component {}
</style>