import Vue from 'vue'
import Component from 'vue-class-component'

import { namespace } from 'vuex-class'
import { QiankunStore, QiankunActions, QiankunMessage } from '@/store/qiankun'
const qiankunStore = namespace('qiankun')

@Component
export default class QiankunMixin extends Vue {
	@qiankunStore.State('store') qiankunStore!: QiankunStore
	@qiankunStore.State('actions') qiankunActions!: QiankunActions
	@qiankunStore.State('message') qiankunMessage!: QiankunMessage
}
