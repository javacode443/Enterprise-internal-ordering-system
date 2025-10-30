	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import baobei from '@/views/baobei/list'
	import yonghu from '@/views/yonghu/list'
	import discusscaipinxinxi from '@/views/discusscaipinxinxi/list'
	import caipinxinxi from '@/views/caipinxinxi/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'
	import caipinfenlei from '@/views/caipinfenlei/list'
	import diancanxinxi from '@/views/diancanxinxi/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/baobei',
			name: '报备',
			component: baobei
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/discusscaipinxinxi',
			name: '菜品信息评论',
			component: discusscaipinxinxi
		}
		,{
			path: '/caipinxinxi',
			name: '菜品信息',
			component: caipinxinxi
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/caipinfenlei',
			name: '菜品分类',
			component: caipinfenlei
		}
		,{
			path: '/diancanxinxi',
			name: '点餐信息',
			component: diancanxinxi
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
