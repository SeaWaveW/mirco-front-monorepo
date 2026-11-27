/** 由 language.xlsx 生成，不要手改 */
export type Language = "chinese" | "english"

export interface LanguageItem {
	code: Language
	desc: string
	iso: string
}

export {}
type IN_home = `首页`
type IN_close = `关闭`
type IN_close_other = `关闭其他`
type IN_refresh = `刷新`
type IN_untitled = `无标题`
type IN_feature_module = `功能模块`
type IN_loading = `加载中`
type IN_load_failed = `加载失败`
type IN_unloading = `卸载中`
type IN_unload_failed = `卸载失败`
type IN_network_anomaly_message = `网络异常，请检查网络`
type IN_not_found = `页面不存在`
type IN_app_intro = `介绍服务`
type IN_app_base = `基础服务`
type IN_app_config = `配置`
type IN_app_merchant = `商家`
type IN_menu_setting = `设置`
type IN_menu_user = `用户`
type IN_menu_user_manage = `用户管理`
type IN_menu_user_query = `用户查询`
type IN_menu_project = `项目管理`
type IN_menu_menu = `菜单设置`
type IN_menu_order = `订单统计`
type IN_menu_order_search = `统计查询`
type IN_menu_time_search = `时间查询`
export type LocaleKey =
	| 'home'
	| 'close'
	| 'close_other'
	| 'refresh'
	| 'untitled'
	| 'feature_module'
	| 'loading'
	| 'load_failed'
	| 'unloading'
	| 'unload_failed'
	| 'network_anomaly_message'
	| 'not_found'
	| 'app_intro'
	| 'app_base'
	| 'app_config'
	| 'app_merchant'
	| 'menu_setting'
	| 'menu_user'
	| 'menu_user_manage'
	| 'menu_user_query'
	| 'menu_project'
	| 'menu_menu'
	| 'menu_order'
	| 'menu_order_search'
	| 'menu_time_search'

export interface LocaleTranslate {
	(key: 'home'): IN_home
	(key: 'close'): IN_close
	(key: 'close_other'): IN_close_other
	(key: 'refresh'): IN_refresh
	(key: 'untitled'): IN_untitled
	(key: 'feature_module'): IN_feature_module
	(key: 'loading'): IN_loading
	(key: 'load_failed'): IN_load_failed
	(key: 'unloading'): IN_unloading
	(key: 'unload_failed'): IN_unload_failed
	(key: 'network_anomaly_message'): IN_network_anomaly_message
	(key: 'not_found'): IN_not_found
	(key: 'app_intro'): IN_app_intro
	(key: 'app_base'): IN_app_base
	(key: 'app_config'): IN_app_config
	(key: 'app_merchant'): IN_app_merchant
	(key: 'menu_setting'): IN_menu_setting
	(key: 'menu_user'): IN_menu_user
	(key: 'menu_user_manage'): IN_menu_user_manage
	(key: 'menu_user_query'): IN_menu_user_query
	(key: 'menu_project'): IN_menu_project
	(key: 'menu_menu'): IN_menu_menu
	(key: 'menu_order'): IN_menu_order
	(key: 'menu_order_search'): IN_menu_order_search
	(key: 'menu_time_search'): IN_menu_time_search
}
