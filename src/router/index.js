import { createRouter, createWebHistory } from 'vue-router'
import StartView from '../views/StartView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Start',
      component: StartView,
      meta:{title: 'crumbStart'}
    },
      {
      path: '/poll/:id',
      name: 'PollView',
      component: () => import('../views/PollView.vue')
    },
    {
      path: '/lobby/:id',
      name: 'LobbyView',
      component: () => import('../views/LobbyView.vue')
    },
    {
      path: '/create/',
      name: 'CreateView',
      component: () => import('../views/CreateView.vue')
    },
    {
      path: '/result/:id',
      name: 'ResultView',
      component: () => import('../views/ResultView.vue')
    },
    
    {
      path: '/faq/:programid',
      name: 'FAQ',
      component: () => import('../views/FAQView.vue'),
      meta:{title: 'crumbFAQ'}
    },

    {
      path: '/questions/',
      name: 'Question',
      component: () => import('../views/Questions.vue'),
      meta:{title: 'crumbQuestions'}
    },

    {
      path: '/compare/',
      name: 'CompareProgramView',
      component: () => import('/src/views/CompareProgramView.vue'),
      meta:{title: 'crumbCompareProgram'}
    },
   
    {
      path: '/admin/',
      name: 'AdminView',
      component: () => import('../views/AdminView.vue'),
      meta:{title: 'crumbAdmin'}
      
    }, 
    {
      path: '/ranking/',
      name: 'RankingView',
      component: () => import('../views/RankingView.vue'),
      meta:{title: 'crumbRanking'}
    }

  ]

})

export default router
