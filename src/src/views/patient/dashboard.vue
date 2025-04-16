<script setup>
import { ref } from 'vue';
import { 
    UserOutlined, 
    HomeOutlined, 
    BarChartOutlined,
    LineChartOutlined,
    PieChartOutlined, 
    AreaChartOutlined
} from '@ant-design/icons-vue';

const selectedKeys = ref(['1']);
</script>

<template>
    <a-layout style="min-height: 100vh">
        <!-- Sidebar -->
        <a-layout-sider width="220" theme="light">
            <div class="logo-container">
                <a-avatar :size="{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }" icon="user">
                    <template #icon><UserOutlined /></template>
                </a-avatar>
            </div>
            <a-menu v-model:selectedKeys="selectedKeys" theme="light" mode="inline">
                <a-menu-item key="1">
                    <HomeOutlined />
                    <span>Main</span>
                </a-menu-item>
                <a-menu-item key="2">
                    <BarChartOutlined />
                    <span>Chart 1</span>
                </a-menu-item>
                <a-menu-item key="3">
                    <LineChartOutlined />
                    <span>Chart 2</span>
                </a-menu-item>
                <a-menu-item key="4">
                    <PieChartOutlined />
                    <span>Chart 3</span>
                </a-menu-item>
                <a-menu-item key="5">
                    <AreaChartOutlined />
                    <span>Chart 4</span>
                </a-menu-item>
                <a-menu-item key="6">
                    <UserOutlined />
                    <span>Profile</span>
                </a-menu-item>
            </a-menu>
        </a-layout-sider>

        <!-- Main Content -->
        <a-layout>
            <a-layout-content style="margin: 24px 16px 0">
                <h1 style="margin-bottom: 24px; font-size: 28px">Risk Score: 1-100</h1>

                <a-card title="Details" :bordered="false" style="margin-bottom: 24px;">
                    <template #extra><a href="#">more</a></template>
                    <p>card content</p>
                    <p>card content</p>
                    <p>card content</p>
                </a-card>
                <a-row :gutter="[16, 16]">
                    <a-col :span="12">
                        <a-card :bordered="false" class="dashboard-card"></a-card>
                    </a-col>
                    <a-col :span="12">
                        <a-card :bordered="false" class="dashboard-card"></a-card>
                    </a-col>
                    <a-col :span="12">
                        <a-card :bordered="false" class="dashboard-card"></a-card>
                    </a-col>
                    <a-col :span="12">
                        <a-card :bordered="false" class="dashboard-card"></a-card>
                    </a-col>
                </a-row>
            </a-layout-content>
        </a-layout>
    </a-layout>
</template>

<style scoped>
.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background-color: #e6e6e6;
}

.dashboard-card {
  height: 200px;
  background-color: #e6e6e6;
}

:deep(.ant-menu-item-selected) {
  background-color: #b3b3b3;
}
</style>