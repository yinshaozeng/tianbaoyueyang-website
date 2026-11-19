<template>
  <!--
    首页视图
    组合各个区块组件形成完整的首页
  -->
  <div class="home-page">
    <!-- Hero Banner 轮播 -->
    <HeroBanner />

    <!-- 产品展示区块 -->
    <ProductSection />

    <!-- 解决方案区块 -->
    <section class="solutions-preview">
      <div class="container">
        <div class="section-header text-center">
          <h2 class="section-title">{{ t("home.solutionTitle") }}</h2>
          <p class="section-subtitle">
            {{ t("home.solutionSubtitle") }}
          </p>
        </div>

        <div class="solutions-grid">
          <div
            v-for="solution in solutions"
            :key="solution.id"
            class="solution-card"
          >
            <div class="solution-icon">{{ solution.icon }}</div>
            <h3 class="solution-title">{{ solution.title }}</h3>
            <p class="solution-desc">{{ solution.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据统计区块 -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA 行动号召区块 -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content text-center">
          <h2 class="cta-title">{{ t("home.ctaTitle") }}</h2>
          <p class="cta-subtitle">
            {{ t("home.ctaSubtitle") }}
          </p>
          <div class="cta-actions">
            <router-link to="/contact" class="btn btn-primary btn-large">
              {{ t("home.ctaConsult") }}
            </router-link>
            <router-link to="/solutions" class="btn btn-secondary btn-large">
              {{ t("home.browseSolutions") }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import HeroBanner from "@/components/home/HeroBanner.vue";
import ProductSection from "@/components/home/ProductSection.vue";
import { useLanguage } from "@/composables/useLanguage";
import { computed } from "vue";

export default {
  name: "Home",

  components: {
    HeroBanner,
    ProductSection,
  },

  setup() {
    const { t } = useLanguage();
    /**
     * 解决方案数据 - 使用 computed 使其响应式
     */
    const solutions = computed(() => [
      {
        id: 1,
        icon: "🏭",
        title: t("solutions.manufacturing"),
        description: t("solutions.manufacturingDesc"),
        link: "/solutions/manufacturing",
      },
      {
        id: 2,
        icon: "🚗",
        title: t("solutions.automotive"),
        description: t("solutions.automotiveDesc"),
        link: "/solutions/automotive",
      },
    ]);

    /**
     * 统计数据 - 使用 computed 使其响应式
     */
    const stats = computed(() => [
      { number: "20+", label: t("home.statsYears") },
      { number: "60+", label: t("home.statsClients") },
      { number: "98%", label: t("home.statsSatisfaction") },
      { number: "50+", label: t("home.statsSupport") },
    ]);

    return {
      solutions,
      stats,
      t,
    };
  },
};
</script>

<style scoped>
/**
 * 首页样式
 */

.home-page {
  width: 100%;
}

/* 解决方案预览区块 */
.solutions-preview {
  padding: var(--spacing-4xl) 0;
  background: var(--color-bg-primary);
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  margin-top: var(--spacing-3xl);
}

.solution-card {
  padding: var(--spacing-2xl);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: all var(--transition-base);
  border: 2px solid transparent;
}

.solution-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
}

.solution-icon {
  font-size: 48px;
  margin-bottom: var(--spacing-md);
}

.solution-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}

.solution-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: 0;
}

/* 统计数据区块 */
.stats-section {
  padding: var(--spacing-4xl) 0;
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-primary-dark)
  );
  color: var(--color-text-white);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-2xl);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-sm);
}

.stat-label {
  font-size: var(--font-size-lg);
  opacity: 0.9;
}

.section-header {
  margin-bottom: var(--spacing-3xl);
}

/* CTA 行动号召区块 */
.cta-section {
  padding: var(--spacing-4xl) 0;
  background: var(--color-bg-primary);
}

.cta-content {
  max-width: 800px;
  margin: 0 auto;
}

.cta-title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
}

.cta-subtitle {
  font-size: var(--font-size-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-2xl);
}

.cta-actions {
  display: flex;
  gap: var(--spacing-lg);
  justify-content: center;
}

/* 通用区块样式 */
.section-title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
}

.section-subtitle {
  font-size: var(--font-size-xl);
  color: var(--color-text-secondary);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .solutions-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-lg);
  }

  .cta-title {
    font-size: var(--font-size-3xl);
  }

  .cta-subtitle {
    font-size: var(--font-size-base);
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }

  .cta-actions .btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>
