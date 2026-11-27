import Vue from 'vue'
import VueRouter, { Route } from 'vue-router'
/**
 * vscode不生效解决方法
 * 文件 -> 首选项 -> 设置 -> 用户 -> 拓展 -> vetur -> Validation: Script(取消勾选)
 * 解读：按照TypeScript 的语法规则去校验script中的语句
 */
declare module 'vue/types/vue' {
	// 挂载的全局常量
	interface Vue {
		$router: VueRouter
		$route: Route
	}
}
