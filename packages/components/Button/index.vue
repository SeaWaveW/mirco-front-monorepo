<template>
    <button class="button-component" v-bind="vBind" v-on="$listeners">
        <i v-if="$props.icon" :class="$props.icon"/>
        <slot></slot>
    </button>
</template>

<script lang="ts" setup>

const $props = defineProps({
    size: String,
    type: String,
    plain: Boolean,
    round: Boolean,
    circle: Boolean,
    loading: Boolean,
    disabled: Boolean,
    icon: String,
})
const vBind = computed(() => {
    let { loading, disabled, plain, round, circle, size, type, ...props } = $props
    size ||= 'mini' // 默认大小
    type ||= 'default'
    const disabledStatus = loading || disabled
    return {
        ...props,
        disabled: disabledStatus,
        class: {
            [`button-component--${size}`]: ['default', 'medium', 'small', 'mini'].includes(size as string),
            [`button-component--${type}`]: true,
            'is-plain': plain,
            'is-round': round,
            'is-circle': circle,
            'is-disabled': disabledStatus
        }
    }
})
const $listeners = useListeners()

</script>

<style lang="scss">
@mixin button ($color, $hf-color) {
    color: $white;
    border-color: $color;
    background-color: $color;
    &:hover, &:focus {
        color: $white;
        border-color: $hf-color;
        background-color: $hf-color;
    }
    &:active {
        color: $white;
        border-color: $color;
        background-color: $color;
    }
    &.is-disabled {
        &:hover, &:focus, &:active {
            color: $white;
            border-color: $color;
            background-color: $color;
        }
    }
}
@mixin plain ($color, $br-color, $b-color) {
    &.is-plain {
        color: $color;
        background-color: $b-color;
        border-color: $br-color;
        &:hover, &:focus, &:active {
            background-color: $color;
            border-color: $color;
            color: $white;
        }
        &.is-disabled {
            &:hover, &:focus, &:active {
                color: $color;
                background-color: $b-color !important;
                border-color: $br-color !important;
            }
        }
    }
}
.button-component {
    display: inline-block;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    background-color: $white;
    border: 1px solid $info-seven;
    color: $black-seven-rgb;
    appearance: none;
    text-align: center;
    box-sizing: border-box;
    outline: none;
    margin: 0;
    transition: .1s;
    font-weight: 500;
    user-select: none;
    font-size: 14px;
    border-radius: 4px;
    & + & {
        margin-left: 10px;
    }
    &:hover, &:focus {
        color: $primary;
        border-color: $primary-seven;
        background-color: $primary-nine;
    }
    &:active {
        outline: none;
        color: $primary;
        border-color: $primary;
        opacity: 0.8;
    }
    &.is-disabled {
        opacity: 0.5;
        cursor: not-allowed;
        &:hover, &:focus, &:active {
            color: $black-seven-rgb;;
            border-color: $info-seven;
            background-color: $white;
        }
    }
    &--default {
        padding: 12px 20px;
    }
    &--medium {
        padding: 10px 20px;
    }
    &--small {
        padding: 9px 15px;
    }
    &--mini {
        padding: 7px 15px;
    }
    &.is-plain {
        &:hover, &:focus, &:active {
            background-color: $white;
            border-color: $primary;
            color: $primary;
        }
        &.is-disabled {
            &:hover, &:focus, &:active {
                color: $black-seven-rgb;;
                border-color: $info-seven;
                background-color: $white;
            }
        }
    }
    &.is-round {
        border-radius: 20px
    }
    &.is-circle {
        border-radius: 50%
    }
    &--primary {
        @include button($primary, $primary-two);
        @include plain($primary, $primary-six, $primary-nine);
    }
    &--success {
        @include button($success, $success-two);
        @include plain($success, $success-six, $success-nine);
        
    }
    &--danger {
        @include button($danger, $danger-two);
        @include plain($danger, $danger-six, $danger-nine);
    }
    &--error {
        @include button($error, $error-two);
        @include plain($error, $error-six, $error-nine);
    }
    &--warning {
        @include button($warning, $warning-two);
        @include plain($warning, $warning-six, $warning-nine);
    }
    &--info {
        @include button($info, $info-two);
        @include plain($info, $info-six, $info-nine);
    }
}
</style>