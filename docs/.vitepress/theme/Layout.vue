<script setup>
import {ref,computed,watch,onMounted,onUnmounted} from 'vue'
import {useData,withBase,Content} from 'vitepress'
import {BookOpen,ChevronDown,Search,Menu,X,List} from '@lucide/vue'
import {icons} from './icons.js'
import {data} from './pages.data.js'
import City from './City.vue'
const {frontmatter:f,page}=useData()
const home=computed(()=>f.value.order===0)
import {groups,entries} from './navigation.js'
const expanded=ref(new Set(['はじめての方へ', '基本ルール']))
watch(()=>f.value.folder, name=>{if(name)expanded.value.add(name)}, {immediate:true})
function toggle(name){
  if(expanded.value.has(name)) expanded.value.delete(name)
  else expanded.value.add(name)
}
const link=p=>withBase(p.url)
const drawer=ref(false), dialog=ref(), q=ref(''), input=ref()
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
const results=computed(()=>data.filter(p=>normalize(q.value.trim()).split(/\s+/).every(w=>normalize([p.title,p.label,p.folder,p.shortcut,p.summary,p.body,p.group].join(' ')).includes(w))))
function search(){drawer.value=false;q.value='';dialog.value.showModal();input.value.focus()}
function key(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
  if(e.key==='Escape')drawer.value=false
}
onMounted(()=>window.addEventListener('keydown',key))
onUnmounted(()=>window.removeEventListener('keydown',key))
watch(page,()=>{drawer.value=false;dialog.value?.close()})
</script>

<template>
<header>
  <button class="mobile" aria-label="メニュー" @click="drawer=!drawer"><component :is="drawer?X:Menu"/></button>
  <a class="logo" :href="withBase('/')">
    <img :src="withBase('/DRG_City_logo.png')" width="38" height="38" alt="">
    <span>DRG <b>CITY</b></span>
  </a>
  <button class="search" aria-label="サイト内検索" @click="search"><Search :size="18"/><span>サイト内を検索</span><kbd>Ctrl K</kbd></button>

</header>
<div v-if="drawer" class="shade" @click="drawer=false"/>
<nav :class="{open:drawer}">
  <section v-for="group in groups" :key="group">
    <strong>{{group}}</strong>
    <template v-for="p in entries(group)" :key="p.url || p.title">
      <template v-if="p.children">
        <button class="folder" :aria-expanded="expanded.has(p.title)" @click="toggle(p.title)">
          <component :is="icons[p.icon]||BookOpen" :size="19"/>{{p.title}}<ChevronDown :size="16"/>
        </button>
        <div class="children" v-show="expanded.has(p.title)">
          <a v-for="child in p.children" :key="child.url" :href="link(child)"
             :aria-current="child.title===f.title?'page':undefined" @click="drawer=false">{{child.label || child.title}}</a>
        </div>
      </template>
      <template v-else>
        <a :href="link(p)" :aria-current="p.title===f.title?'page':undefined" @click="drawer=false">
          <component :is="icons[p.icon]||BookOpen" :size="19"/>{{p.label || p.title}}
        </a>
        <div v-if="p.shortcut" class="children">
          <a :href="link(p)+'#'+p.anchor" @click="drawer=false">{{p.shortcut}}</a>
        </div>
      </template>
    </template>
  </section>
</nav>
<div class="wrap">
<main>
  <div v-if="home" class="hero">
    <City/>
    <div class="caption">
      <div class="tag">OFFICIAL GUIDE</div>
      <h1>DRG <b>CITY</b></h1>
      <strong>公式ルール・プレイヤーガイド</strong>
    </div>
  </div>
  <template v-else>
    <a :href="withBase('/')">ホーム</a>　/　{{f.group}}<span v-if="f.folder">　/　{{f.folder}}</span>
    <h1>{{page.isNotFound?'ページが見つかりません':f.title}}</h1>
  </template>
  <details :key="page.relativePath" v-if="page.headers.length"><summary>ページ内目次</summary><a v-for="item in page.headers" :href="item.link">{{item.title}}</a></details>
  <Content/>
</main>
<aside v-if="page.headers.length"><strong><List :size="17"/>ページ内目次</strong>
<a v-for="item in page.headers" :href="item.link">{{item.title}}</a></aside>
</div>
<dialog ref="dialog" aria-label="サイト内検索" @click.self="dialog.close()">
  <div class="query"><Search/><input ref="input" v-model="q" placeholder="キーワードを入力" aria-label="キーワード" @keydown.enter="$event.isComposing||dialog.querySelector('a')?.click()"/><button @click="dialog.close()" aria-label="閉じる"><X/></button></div>
  <a v-for="p in results" :href="link(p)" @click="dialog.close()">{{p.title}}<small>{{p.folder || p.group}}</small></a>
  <p v-if="!results.length">一致するページがありません。</p>
</dialog>
</template>
