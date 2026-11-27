module.exports = {
	presets: ['@vue/cli-plugin-babel/preset'],
	plugins: [
		// element-ui
		[
			'component',
			{
				libraryName: 'element-ui',
				styleLibraryName:
					'~node_modules/element-ui/packages/theme-chalk/src', // 指定路径
				ext: '.scss', // 寻找scss文件
			},
		],
	],
}
