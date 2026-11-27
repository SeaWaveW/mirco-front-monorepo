<template>
    <div class="upload-component">
        <Button plain @click="handlerClick">默认按钮</Button>
        <input type="file" ref="inputFile" v-bind="vBind" v-on="vOn"/>
    </div>
</template>

<script lang="ts" setup>
import Button from '../Button/index.vue'
import filesize from 'filesize'
import { useConfirmBox } from '../Confirm/main'
import type { InspectFile } from './types'

const confirmBox = useConfirmBox()

defineOptions({
	model: {
		event: 'input',
		prop: 'value',
	},
})
const $emit = defineEmits(['input'])

const $props = defineProps({
    accept: {
        type: [String, Array],
        default: '.*'
    },
    multiple: {
        type: Boolean,
        default: false
    },
    size: {
        type: Number,
        default: -1
    },
    value: {
        type: Array,
        default(){
            return []
        }
    },
    disabled: Boolean,
    drag: Boolean
})
const _accept = computed(() => {
    let { accept } = $props
    accept = Array.isArray(accept) ? accept : [accept]
    accept = (accept as string[]).map(str => accept.includes('.') ? str : `.${str}`)
    return accept.includes('.*') ? '' : accept.join(',')
})
const vBind = computed(() => {
    return {
        accept: _accept.value,
        multiple: $props.multiple
    }
})

const vOn = computed(() => {
    return {
        change: (event: Event) => {
            const inputEl = event.target as HTMLInputElement
            //                               使用Array.from去除关联性
            let files = $props.multiple ?  Array.from(inputEl.files as FileList) : [inputEl.files![0]]
            inputEl.value = '' // 清空: 以保持下次选择文件时触发change
            // 变量接收
            const eligibles: InspectFile[] = [] // 符合
            const inconformitys: InspectFile[] = [] // 不符合
            // 循环文件列表
            files.forEach(file => {
                const names = file.name.split('.')
                const suffix = names.length > 1 ? `.${names[names.length - 1]}`.toLocaleLowerCase() : ''
                // 若存在后缀限制 且 不符合
                if(_accept.value && !_accept.value.includes(suffix)) {
                    let type: InspectFile['type'] = 'name'
                    if($props.size > -1 && file.size > $props.size) {
                        type = 'name_size'
                    }
                    inconformitys.push({
                        type: 'name',
                        file
                    })
                }
                // 否则
                else {
                    // 若存在大小限制
                    if($props.size > -1 && file.size > $props.size) {
                        inconformitys.push({
                            type: 'size',
                            file
                        })
                    } else {
                        eligibles.push({
                            file
                        })
                    }
                }
            })
            // 若存在 不符文件 
            if(inconformitys.length) {
                const message = [...eligibles, ...inconformitys].map((inspectFile, inspectIndex) => {
                    const { name, size } = inspectFile.file
                    const unitSize = filesize(size, { standard: 'iec', round: 0 }).toLocaleUpperCase()
                    const index = files.length > 1 ? `${inspectIndex + 1}：` : ''
                    return `<p class="msg ${inspectFile.type || 'suc'}">${index}<label class="file-name">${name}</label>（<span class="file-size">${unitSize}</span>）</p>`
                }).join('')
                const isHaveEligible = eligibles.length
                confirmBox({
                    title: `<p class="title">上传确认</p>`,
                    customClass: 'upload-confirm',
                    dangerouslyUseHTMLString: true,
                    // message: `<div class="title">您所选文件如下，请确认：</div>${message}`,
                    message,
                    cancelButtonText: isHaveEligible ? '重新选择' : '关闭',
                    confirmButtonText: isHaveEligible ? '确认上传' : '重新选择',
                    interceptor: (type, instance)  => {
                        instance.close()
                        if(isHaveEligible) {
                            if(type === 'confirm') {
                                addFiles(eligibles.map(inspectFile => inspectFile.file))
                            } else if(type === 'cancel'){
                                handlerClick()
                            }
                        } else {
                            if(type === 'confirm') {
                                handlerClick()
                            }
                        }
                    }
                })
            } 
            // 否则
            else {
                addFiles(files)
            }
        }
    }
})

const addFiles = (files: File[]) => {
    const values = files.reduce((arr, file) => {
        arr.push({
            id: Math.round(Math.random() * 9999999),
            fileId: Math.round(Math.random() * 9999999),
            fileName: file.name,
            file
        })
        return arr
    }, [] as any)
    $props.value.push(...values)
    $emit('input', $props.value)
}

const inputFile = ref()
const handlerClick = () =>  {
    if($props.disabled) return
    inputFile!.value?.click()
}

</script>

<style lang="scss">
.upload-component {
    > input[type="file"] {
        display: none;
    }
}
.upload-confirm {
    .confirm-header {
        .title {
            font-size: 16px;
        }
    }
    .confirm-body {
        padding: 15px !important;
        .msg {
            font-size: 14px;
            margin-bottom: 2px;
            // &.suc {
            //     color: $success;
            // }
            &.name, &.size, &.name_size {
                text-decoration: $warning wavy underline
            }
            &.name {
                .file-name {
                    color: $danger;
                }
            }
            &.size {
                .file-size {
                    color: $danger;
                }
            }
            &.name_size {
                .file-name, .file-size{
                    color: $danger;
                }
            }
        }
    }
}
</style>