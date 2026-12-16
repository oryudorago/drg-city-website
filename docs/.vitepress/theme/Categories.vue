<script setup>
import {withBase} from 'vitepress'
import {BookOpen,ChevronRight} from '@lucide/vue'
import {entries} from './navigation.js'
import {icons} from './icons.js'
defineProps({group:String})
</script>

<template>
  <div class="grid">
    <div class="card" v-for="item in entries(group,true)" :key="item.title">
      <i><component :is="icons[item.icon] || BookOpen"/></i>
      <div class="card-body">
        <strong v-if="item.children">{{item.title}}</strong>
        <a v-else class="primary" :href="withBase(item.url)">
          <strong>{{item.label || item.title}}</strong>
          <small v-if="!item.shortcut && !item.label?.includes(item.summary)">{{item.summary}}</small>
          <ChevronRight :size="17"/>
        </a>
        <div v-if="item.children || item.shortcut" class="subpages">
          <a v-for="child in item.children" :key="child.url" :href="withBase(child.url)">{{child.label || child.title}}</a>
          <a v-if="item.shortcut" :href="withBase(item.url)+'#'+item.anchor">{{item.shortcut}}</a>
        </div>
      </div>
    </div>
  </div>
</template>
