import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);

/* Layout */
import Layout from "@/layout";

/**
 * Note: sub-menu only appear when route children.length >= 1
 * Detail see: https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 *
 * hidden: true                   if set true, item will not show in the sidebar(default is false)
 * alwaysShow: true               if set true, will always show the root menu
 *                                if not set alwaysShow, when item has more than one children route,
 *                                it will becomes nested mode, otherwise not show the root menu
 * redirect: noRedirect           if set noRedirect will no redirect in the breadcrumb
 * name:'router-name'             the name is used by <keep-alive> (must set!!!)
 * meta : {
    roles: ['admin','editor']    control the page roles (you can set multiple roles)
    title: 'title'               the name show in sidebar and breadcrumb (recommend set)
    icon: 'svg-name'/'el-icon-x' the icon show in the sidebar
    breadcrumb: false            if set false, the item will hidden in breadcrumb(default is true)
    activeMenu: '/example/list'  if set path, the sidebar will highlight the path you set
  }
 */

/**
 * constantRoutes
 * a base page that does not have permission requirements
 * all roles can be accessed
 */
export const constantRoutes = [
  {
    path: "/login",
    component: () => import("@/views/login/index"),
    hidden: true,
  },

  {
    path: "/404",
    component: () => import("@/views/404"),
    hidden: true,
  },

  {
    path: "/",
    component: Layout,
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: () => import("@/views/dashboard/index"),
        meta: { title: "控制台", icon: "dashboard" },
      },
    ],
  },
  {
    path: "/banner",
    component: Layout,
    redirect: "/banner",
    children: [
      {
        path: "banner",
        name: "banner",
        component: () => import("@/views/banner/index"),
        meta: { title: "轮播图", icon: "el-icon-picture" },
      },
    ],
  },
  {
    path: "/notice",
    component: Layout,
    redirect: "/notice",
    children: [
      {
        path: "notice",
        name: "notice",
        component: () => import("@/views/notice/index"),
        meta: { title: "系统公告", icon: "el-icon-s-comment" },
      },
    ],
  },
  {
    path: "/member",
    component: Layout,
    meta: { title: "会员管理", icon: "el-icon-s-custom" },
    children: [
      {
        path: "index",
        name: "index",
        component: () => import("@/views/member/index"),
        meta: { title: "会员管理", icon: "el-icon-s-help" },
      },
      {
        path: "level",
        name: "level",
        component: () => import("@/views/member/level"),
        meta: { title: "会员等级", icon: "el-icon-s-data" },
      },
    ],
  },
  {
    path: "/product",
    component: Layout,
    meta: { title: "商品管理", icon: "el-icon-s-custom" },
    children: [
      {
        path: "classification",
        name: "classification",
        component: () => import("@/views/product/classification"),
        meta: { title: "商品分类", icon: "el-icon-menu" },
      },
      {
        path: "brand",
        name: "brand",
        component: () => import("@/views/product/brand"),
        meta: { title: "商品品牌", icon: "el-icon-s-shop" },
      },
      {
        path: "list",
        name: "list",
        component: () => import("@/views/product/index"),
        meta: { title: "商品列表", icon: "el-icon-s-unfold" },
      },
    ],
  },
  {
    path: "/order",
    component: Layout,
    meta: { title: "订单管理", icon: "el-icon-s-order" },
    children: [
      {
        path: "list",
        name: "list",
        component: () => import("@/views/order/index"),
        meta: { title: "订单列表", icon: "el-icon-s-fold" },
      },
      {
        path: "recycle",
        name: "recycle",
        component: () => import("@/views/order/recycle"),
        meta: { title: "订单回收", icon: "el-icon-s-marketing" },
      },
    ],
  },
  {
    path: "/finance",
    component: Layout,
    meta: { title: "财务管理", icon: "el-icon-s-goods" },
    children: [
      {
        path: "list",
        name: "list",
        component: () => import("@/views/finance/withdraw"),
        meta: { title: "提现申请", icon: "el-icon-s-finance" },
      },
      {
        path: "brand",
        name: "brand",
        component: () => import("@/views/finance/details"),
        meta: { title: "变动明细", icon: "el-icon-s-claim" },
      },
    ],
  },
  {
    path: "/article",
    component: Layout,
    redirect: "/article",
    meta: { title: "文章管理", icon: "el-icon-s-flag" },
    children: [
      {
        path: "article",
        name: "article",
        component: () => import("@/views/article/index"),
        meta: { title: "文章列表", icon: "el-icon-s-order" },
      },
      {
        path: "category",
        name: "category",
        component: () => import("@/views/article/classification"),
        meta: { title: "文章分类", icon: "el-icon-menu" },
      },
    ],
  },
  {
    path: "/system",
    component: Layout,
    meta: { title: "系统管理", icon: "el-icon-s-tools" },
    children: [
      {
        path: "admin",
        name: "admin",
        component: () => import("@/views/system/admin"),
        meta: { title: "管理员", icon: "el-icon-s-custom" },
      },
      {
        path: "role",
        name: "role",
        component: () => import("@/views/system/role"),
        meta: { title: "角色管理", icon: "el-icon-s-check" },
      },
      {
        path: "parameter",
        name: "parameter",
        component: () => import("@/views/system/parameter"),
        meta: { title: "参数管理", icon: "el-icon-info" },
      },
    ],
  },
  // {
  //   path: "/example",
  //   component: Layout,
  //   redirect: "/example/table",
  //   name: "Example",
  //   meta: { title: "Example", icon: "el-icon-s-help" },
  // },
  // {
  //   path: "external-link",
  //   component: Layout,
  //   children: [
  //     {
  //       path: "https://panjiachen.github.io/vue-element-admin-site/#/",
  //       meta: { title: "External Link", icon: "link" },
  //     },
  //   ],
  // },

  // 404 page must be placed at the end !!!
  { path: "*", redirect: "/404", hidden: true },
];

const createRouter = () =>
  new Router({
    // mode: 'history', // require service support
    scrollBehavior: () => ({ y: 0 }),
    routes: constantRoutes,
  });

const router = createRouter();

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter();
  router.matcher = newRouter.matcher; // reset router
}

export default router;
