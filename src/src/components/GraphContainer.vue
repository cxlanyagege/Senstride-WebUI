<template>
    <a-layout-content class="graphs">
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
        
    </a-layout-content>
</template>

<script setup>
import graph1 from '@/components/graph1.vue';
import graph2 from '@/components/graph2.vue';
import graph3 from '@/components/graph3.vue';
import graph4 from '@/components/graph4.vue';

const graphs = [
    { title: 'Stability - Straight Walking', icon: 'LineChartOutlined', component: graph1 },
    { title: 'Stability - Uneven Ground', icon: 'LineChartOutlined', component: graph2 },
    { title: 'Stability - Wet Environment', icon: 'LineChartOutlined', component: graph3 },
    { title: 'Stability - Stair Climbing', icon: 'LineChartOutlined', component: graph4 },
];
</script>

<style scoped>
.dashboard-card {
    margin-bottom: 16px;
}

.card-title {
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
}
</style>