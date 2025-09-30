import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import JobsView from "@/views/JobsView.vue";
import JobView from "@/views/JobView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import AddJobView from "@/views/AddJobView.vue";
import EditJobView from "@/views/EditJobView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
        'path': '/',
        'name': 'home',
        'component': HomeView
    },
    {
        'path': '/jobs',
        'name':'jobs',
        'component': JobsView
    },
    {
        'path': '/:catchAll(.*)',
        'name':'add-jobs',
        'component': NotFoundView
    },
    {
        'path': '/jobs/:id',
        'name':'job-details',
        'component': JobView
    },
    {
        'path': '/jobs/add',
        'name':'addJob',
        'component': AddJobView
    },
    {
        'path': '/jobs/edit/:id',
        'name':'editJob',
        'component': EditJobView
    }
    ]
});

export default router;