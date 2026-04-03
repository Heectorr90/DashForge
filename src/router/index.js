import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/blog",
    },
  ],
});

// Guardia de Navegación (Navigation Guard)
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("access_token"); // Verificar si el token existe

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Si la ruta requiere auth y no hay token, redirigir al login
    next({ name: "login" });
  } else if (
    (to.name === "login" || to.name === "register") &&
    isAuthenticated
  ) {
    // Si ya estás logueado, no puedes volver a la página de login/registro.
    next({ name: "dashboard" });
  } else {
    // Permitir acceso
    next();
  }
});

export default router;
