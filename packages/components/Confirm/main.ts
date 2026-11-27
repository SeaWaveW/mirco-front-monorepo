import Vue from 'vue'
import Confirm from './index.vue'

interface Options {
    /** 标题 */
    title: string
    /** 内容 */
    message: string
    /** 是否将 title、message 作为 HTML 片段 */
    dangerouslyUseHTMLString?: boolean
    /** 自定义类名 */
    customClass?: string
    /** 是否显示取消按钮 */
    showCancelButton?: boolean
     /** 取消按钮的文本内容 */
    cancelButtonText?: string
    /** 取消按钮的自定义类名 */
    cancelButtonClass?: string
    /** 取消按钮的加载状态 */
    cancelButtonLoading?: boolean,
    /** 取消按钮的禁用状态 */
    cancelButtonDisabled?: boolean,
    /** 是否显示确定按钮 */
    showConfirmButton?: boolean
    /** 确定按钮的文本内容 */
    confirmButtonText?: string
    /** 确定按钮的自定义类名 */
    confirmButtonClass?: string
    /** 确定按钮的加载状态 */
    confirmButtonLoading?: boolean,
    /** 确定按钮的禁用状态 */
    confirmButtonDisabled?: boolean,
    /** 是否可通过点击遮罩关闭 */
    closeOnClickModal?: boolean
    /** 是否可通过按下 ESC 键关闭  */
    closeOnPressEscape?: boolean
    /** 拦截器  */
    interceptor?: ConfirmBoxInterceptor
    /** 挂载完成调用  */
    mounted?: Function
    /** 卸载完成调用  */
    unMounted?: Function
}
export type ConfirmBoxType = 'model' | 'esc' | 'close' | 'confirm' | 'cancel'
export type ConfirmBoxThenType = Extract<ConfirmBoxType, 'confirm'>
export type ConfirmBoxCatchType = Exclude<ConfirmBoxType, 'confirm'>
export type ConfirmInstance = Pick<Options, 
    'title' | 'message'
    | 'cancelButtonText' | 'cancelButtonLoading' | 'cancelButtonDisabled'
    | 'confirmButtonClass' | 'confirmButtonLoading' | 'confirmButtonDisabled'
> & {
    close: Function
}
export type ConfirmBoxInterceptor = (type: ConfirmBoxType, instance: ConfirmInstance) => void

export const useConfirmBox = () => {
	return (options: Options = ({} as Options)) => {
        return new Promise<ConfirmBoxThenType>((resolve, reject) => {
            // 将vue组件变为构造函数
            const previewConstructor = Vue.extend(Confirm)
            // 实例化组件
            let previewInstance = new previewConstructor()
            // 更新配置项
            Object.keys(options).forEach(key => {
                (previewInstance  as any)[key] = (options as any)[key]
            });
            // 定义关闭事件
            ;(previewInstance  as any).done = (type: ConfirmBoxType) => {
                document.body.removeChild(preview.$el)
                type === 'confirm' ? resolve(type) : reject(type)
                previewInstance.$destroy()
                options?.unMounted?.()
                previewInstance = null as any
                preview = null as any
            }
            // 将组件进行独立化（文档化）
            let preview = previewInstance.$mount()
            // 挂载其真实dom
            document.body.appendChild(preview.$el)
            // 若存在挂载事件 ( preview?. )
            previewInstance.$nextTick(() => {
                options?.mounted?.()
            })
        })
    }
}