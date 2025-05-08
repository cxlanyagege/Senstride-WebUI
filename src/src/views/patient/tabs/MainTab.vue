<template>
    <h1 style="margin-bottom: 24px; font-size: 28px">Risk Score: 1-100</h1>
    <a-card :bordered="false" style="margin-bottom: 24px;">
        <template #title>
            <div class="card-title">
                <warning-outlined />
                <span>Warnings</span>
            </div>
        </template>
        <p>Item in walkway: (photo/image)</p>
        <p>Stability on uneven ground deteriorating: 10</p>
        <p>Near miss: 7:21 AM, 22/3/2025 (Wet floor, bathroom)</p>
        <p>Near miss: 8:27 PM, 1/4/2025 (Clutter, hallway)</p>
    </a-card>
    <a-row :gutter="[16, 16]">
        <a-col :span="24" :md="12" v-for="(graph, index) in graphs" :key="index">
            <a-card :bordered="false" class="dashboard-card">
                <template #title>
                    <div class="card-title">
                        <component :is="graph.icon" />
                        <span>{{ graph.title }}</span>
                    </div>
                </template>
                <component :is="graph.component" />
            </a-card>
        </a-col>
    </a-row>
</template>

<script setup>
import { ref } from 'vue';
import graph1 from '@/components/graph1.vue';
import graph2 from '@/components/graph2.vue';
import graph3 from '@/components/graph3.vue';
import graph4 from '@/components/graph4.vue';

const graphs = [
    { title: 'Stability - Straight Walking', icon: 'BarChartOutlined', component: graph1 },
    { title: 'Stability - Uneven Ground', icon: 'LineChartOutlined', component: graph2 },
    { title: 'Stability - Wet Environment', icon: 'LineChartOutlined', component: graph3 },
    { title: 'Stability - Stair Climbing', icon: 'LineChartOutlined', component: graph4 },
];
</script>