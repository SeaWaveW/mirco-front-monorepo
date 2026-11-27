import { createPinia, setActivePinia } from '@saco/pinia'

export { PiniaVuePlugin, createStore } from '@saco/pinia'

export const pinia = createPinia()
// Vue 2 要等根实例 beforeCreate 才激活。挂载前 getMicroApps 已经要读仓库。
setActivePinia(pinia)
