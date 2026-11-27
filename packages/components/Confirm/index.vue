<template>
    <div class="confirm-component">
        <div class="confirm-mask" @click="maskHandler"></div>
        <div class="confirm-container" :class="$props.customClass">
            <div class="confirm-header">
                <div class="confirm-header-html" v-if="$props.dangerouslyUseHTMLString" v-html="$props.title"></div>
                <div class="confirm-header-text" v-else v-text="$props.title"></div>
            </div>
            <div class="confirm-body">
                <div 
                    class="confirm-body-html" 
                    v-if="$props.dangerouslyUseHTMLString" 
                    v-html="$props.message"
                />
                <div class="confirm-body-text" 
                    v-else 
                    v-text="$props.message"
                />
            </div>
            <div class="confirm-footer" v-if="$props.showCancelButton || $props.showConfirmButton">
                <Button 
                    v-if="$props.showCancelButton" 
                    :class="$props.cancelButtonClass"
                    @click="cancelClick"
                >
                    {{ $props.cancelButtonText }}
                </Button>
                <Button 
                    type="primary"
                    v-if="$props.showConfirmButton" 
                    :class="$props.confirmButtonClass"
                    @click="confirmClick"
                >
                    {{ $props.confirmButtonText }}
                </Button>
            </div>
        </div>
    </div>
    
</template>

<script lang="ts" setup>
import Button from '../Button/index.vue'

import type { ConfirmBoxType } from './main'

const $props = defineProps({
    /** MessageBox 标题 */
    title: String,
    /** 内容 */
    message: String,
    /** 是否将 title、message 属性作为 HTML 片段处理 */
    dangerouslyUseHTMLString: Boolean,
    /** MessageBox 的自定义类名 */
    customClass: String,
    /** 是否显示取消按钮 */
	showCancelButton: {
        type: Boolean,
        default: true
    },
    /** 取消按钮的文本内容 */
	cancelButtonText: {
        type: String,
        default: '取消 '
    },
    /** 取消按钮的自定义类名 */
	cancelButtonClass: {
        type: String,
        default: ''
    },
    /** 取消按钮的加载状态 */
    cancelButtonLoading: Boolean,
    /** 取消按钮的禁用状态 */
    cancelButtonDisabled: Boolean,
    /** 是否显示确定按钮 */
	showConfirmButton: {
        type: Boolean,
        default: true
    },
    /** 确定按钮的文本内容 */
	confirmButtonText: {
        type: String,
        default: '确定'
    },
    /** 确定按钮的自定义类名 */
	confirmButtonClass: {
        type: String,
        default: ''
    },
    /** 确定按钮的加载状态 */
    confirmButtonLoading: Boolean,
    /** 确定按钮的禁用状态 */
    confirmButtonDisabled: Boolean,
    /** 是否可通过点击遮罩关闭 MessageBox */
	closeOnClickModal: {
        type: Boolean,
        default: false
    },
    /** 是否可通过按下 ESC 键关闭 MessageBox */
	closeOnPressEscape: {
        type: Boolean,
        default: true
    },
    /** 拦截器  */
    interceptor: Function
})

// 所有事件的关闭检测（即 取消/确定 存在禁用/调用 时禁用事件）
const closeDisabled = computed(() => {
    return $props.cancelButtonLoading || $props.cancelButtonDisabled || $props.confirmButtonLoading || $props.confirmButtonDisabled
})

/** 组件实例  */
const instance = getCurrentInstance()?.proxy
/** 设置组件拦截方法  */
const setInterceptorClose = (type: ConfirmBoxType) => {
    ;(instance as any).close = () => {
        ;(instance as any)?.done?.(type)
    }
    $props!.interceptor!(type, instance)
}
/** 遮罩事件  */
const maskHandler = () => {
    if($props.closeOnClickModal) {
        if(closeDisabled.value) return
        $props.interceptor ? setInterceptorClose('model') : (instance as any).done('model')
    }
}
onMounted(() => {
    $props.closeOnPressEscape && document.addEventListener('keydown', escHandler)
})
onUnmounted(() => {
    $props.closeOnPressEscape && document.removeEventListener('keydown', escHandler)
})
/** 键盘事件  */
const escHandler = (e: KeyboardEvent) => {
    if (e.keyCode === 27) {
        if(closeDisabled.value) return
        $props.interceptor ? setInterceptorClose('esc') : (instance as any).done('esc')
    }
}
/** 确认事件  */
const confirmClick = () => {
    if(closeDisabled.value) return
    $props.interceptor ? setInterceptorClose('confirm') : (instance as any).done('confirm')
}
/** 右上角关闭事件  */
const closeClick = () => {
    if(closeDisabled.value) return
    $props.interceptor ? setInterceptorClose('close') : (instance as any).done('close')
}
/** 取消事件  */
const cancelClick = () => {
    if(closeDisabled.value) return
    $props.interceptor ? setInterceptorClose('cancel') : (instance as any).done('cancel')
}

</script>

<style lang="scss">
.confirm-component {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all $times ease-in-out;
    .confirm-mask {
        @include mask;
        z-index: 1;
    }
    .confirm-container {
        z-index: 2;
        min-width: 400px;
        border: 1px solid $info-nine;
        border-radius: 4px;
        background-color: $white;
        $x-padding: 15px;
        $y-padding: 5px;
        .confirm-header {
            padding: $y-padding $x-padding;
        }
        .confirm-body {
            padding: $y-padding $x-padding;
        }
        .confirm-footer {
            padding: $y-padding $x-padding;
            text-align: right;
        }
    }
}
</style>