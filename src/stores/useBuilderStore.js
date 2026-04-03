import { defineStore } from "pinia";
import { v4 as uuidv4 } from "uuid";
import api from "@/api";

export const useBuilderStore = defineStore("builder", {
  state: () => ({
    dashboards: {
      default: [],
    },
    dashboardNames: {
      default: "Dashboard principal",
    },
    currentDashboardId: "default",
    isEditing: true,
    selectedWidgetId: null,
    notification: {
      show: false,
      message: "",
      type: "success",
    },
  }),

  getters: {
    widgets(state) {
      return state.dashboards[state.currentDashboardId] || [];
    },
    currentName(state) {
      return state.dashboardNames[state.currentDashboardId] || "Sin nombre";
    },
  },

  actions: {
    addWidget(type) {
      this.widgets.push({
        id: uuidv4(),
        type,
        content: type === "text" ? "Nuevo texto" : "Gráfica",
      });

      this.save();
    },

    removeWidget(id) {
      const list = this.dashboards[this.currentDashboardId];

      const index = list.findIndex((w) => w.id === id);

      if (index !== -1) {
        list.splice(index, 1);
      }

      if (this.selectedWidgetId === id) {
        this.selectedWidgetId = null;
      }
    },

    selectWidget(id) {
      this.selectedWidgetId = id;
    },

    createDashboard() {
      const id = "dashboard-" + Date.now();

      this.dashboards[id] = [];
      this.dashboardNames[id] = "";
      this.currentDashboardId = id;
    },

    switchDashboard(id) {
      this.currentDashboardId = id;
      this.selectedWidgetId = null;
      this.isEditing = false;
    },

    updateName(name) {
      this.dashboardNames[this.currentDashboardId] = name;
      this.save();
    },

    save() {
      localStorage.setItem(
        "dashforge-data",
        JSON.stringify({
          dashboards: this.dashboards,
          dashboardNames: this.dashboardNames,
          currentDashboardId: this.currentDashboardId,
        }),
      );
    },

    load() {
      const data = localStorage.getItem("dashforge-data");

      if (data) {
        const parsed = JSON.parse(data);

        this.dashboards = parsed.dashboards || { default: [] };
        this.dashboardNames = parsed.dashboardNames || {
          default: "Dashboard principal",
        };
        this.currentDashboardId = parsed.currentDashboardId || "default";
      }
    },

    async deleteDashboard(id) {
      if (!confirm("¿Eliminar dashboard?")) return;

      const keys = Object.keys(this.dashboards);

      if (keys.length === 1) {
        alert("Debe existir al menos un dashboard");
        return;
      }

      const isLocal = id.toString().startsWith("dashboard-");

      try {
        // SI ES DE BD → eliminar en backend
        if (!isLocal) {
          await api.delete(`/dashboards/${id}`, {
            headers: {
              "X-App": "builder",
            },
          });
        }

        // SIEMPRE eliminar en frontend
        delete this.dashboards[id];
        delete this.dashboardNames[id];

        const newCurrent = Object.keys(this.dashboards)[0];
        this.currentDashboardId = newCurrent;
        this.selectedWidgetId = null;

        this.save();
        this.showNotification("Dashboard eliminado correctamente");
      } catch (e) {
        console.error("Error eliminando", e.response?.data || e);
      }
    },

    async saveToBackend() {
      try {
        const id = this.currentDashboardId;

        // detectar si es local (nuevo)
        const isLocal = id.toString().startsWith("dashboard-");

        if (isLocal) {
          // CREAR
          const res = await api.post(
            "/dashboards",
            {
              name: this.currentName,
              widgets: this.widgets,
              app: "builder",
            },
            {
              headers: {
                "X-App": "builder",
              },
            },
          );

          const newId = res.data.id;

          this.dashboards[newId] = this.widgets;
          this.dashboardNames[newId] = this.currentName;

          delete this.dashboards[id];
          delete this.dashboardNames[id];

          this.currentDashboardId = newId;

          this.showNotification("Guardado correctamente ");
        } else {
          //  UPDATE
          await api.put(
            `/dashboards/${id}`,
            {
              name: this.currentName,
              widgets: this.widgets,
            },
            {
              headers: {
                "X-App": "builder",
              },
            },
          );
          this.showNotification("Actualizado correctamente ");
        }
      } catch (e) {
        console.error("Error backend", e.response?.data || e);
        this.showNotification("Error ❌", "error");
      }
    },

    async loadFromBackend() {
      try {
        const res = await api.get("/dashboards", {
          headers: {
            "X-App": "builder",
          },
        });

        console.log("STATUS:", res.status);
        console.log("DATA RAW:", res.data);

        const dashboards = res.data;

        console.log("ARRAY?", Array.isArray(dashboards));

        if (!dashboards.length) {
          console.log("NO HAY DASHBOARDS");
          this.save();
          return;
        }

        const parsedDashboards = {};
        const parsedNames = {};

        dashboards.forEach((d) => {
          let widgets = [];

          try {
            widgets =
              typeof d.widgets === "string"
                ? JSON.parse(d.widgets)
                : d.widgets || [];
          } catch (e) {
            widgets = [];
          }

          parsedDashboards[d.id] = widgets;

          // CLAVE
          parsedNames[d.id] = d.name || "";
        });

        // REEMPLAZAR TODO
        this.dashboards = parsedDashboards;
        this.dashboardNames = parsedNames;
        this.currentDashboardId = dashboards[0].id;
        this.selectedWidgetId = null;
      } catch (e) {
        console.error("Error cargando dashboards", e.response?.data || e);
      }
      this.save();
    },

    showNotification(message, type = "success") {
      this.notification = {
        show: true,
        message,
        type,
      };

      setTimeout(() => {
        this.notification.show = false;
      }, 2500);
    },
  },
});
