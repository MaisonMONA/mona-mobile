import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import TabsPage from "../views/TabsPage.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: "/register",
  },
  {
    path: "/tabs/",
    component: TabsPage,
    children: [
      {
        path: "", //home is map
        redirect: "/tabs/map",
      },
      {
        path: "map", // carte
        component: () => import("@/views/MapPage.vue"),
      },
      {
        path: "list", // explorer
        component: () => import("@/views/ListPage.vue"),
      },
      {
        path: "collection",
        component: () => import("@/views/CollectionPage.vue"),
      },
      {
        path: "more",
        component: () => import("@/views/MorePage.vue"),
      },
      {
        path: "artist/:id",
        name: "ArtistDetails",
        component: () => import("@/components/ArtistDetails.vue"),
        props: true,
      },
    ],
  },
  {
    path: "/discovery-details/:type/:id",
    component: () => import("@/views/DiscoveryDetailsPage.vue"),
  },
  {
    path: "/category/:category",
    component: () => import("@/views/CategoryPage.vue"),
  },
  {
    path: "/discoveries",
    name: "Discoveries",
    component: () => import("@/views/CategoryPage.vue"),
  },
  {
    path: "/discovery-review",
    component: () => import("@/views/DiscoveryReviewPage.vue"),
  },
  {
    path: "/register",
    component: () => import("@/views/RegisterPage.vue"),
  },
  {
    path: "/login",
    component: () => import("@/views/LoginPage.vue"),
  },
  {
    path: "/loading",
    component: () => import("@/views/DataLoadingPage.vue"),
  },
  {
    path: "/delete",
    component: () => import("@/views/DeleteAllData.vue"),
  },
  {
    path: "/tutorial",
    component: () => import("@/views/TutorialPage.vue"),
  },
  {
    path: "/permission-denied",
    component: () => import("@/views/PermissionDeniedPage.vue"),
  },
  {
    path: "/forgot-password",
    component: () => import("@/views/ForgotPasswordPage.vue"),
  },
  {
    path: "/trophees",
    component: () => import("@/views/TropheesPage.vue"),
  },
  {
    path: "/categories",
    component: () => import("@/views/CategoriesPage.vue"),
  },
  {
  path: "/artists",
  component: () => import("@/views/ArtistsPage.vue"),
  },
  {
    path: "/quartiers",
    component: () => import("@/views/QuartiersPage.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
