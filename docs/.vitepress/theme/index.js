import Layout from './Layout.vue'
import './style.css'
import {h} from 'vue'
import {withBase} from 'vitepress'
import {ChevronRight} from '@lucide/vue'
import Categories from './Categories.vue'
import {data} from './pages.data.js'
const Latest=()=>{
  const [date,msg]=data.find(p=>p.url==='/updates.html').body.split(/\n+/)
  return h('a',{class:'update',href:withBase('/updates.html')},[h('time',date),h('span',msg),h(ChevronRight,{size:17})])
}

export default {Layout,enhanceApp({app}){
  app.component('Categories',Categories)
  app.component('Latest',Latest)
}}
