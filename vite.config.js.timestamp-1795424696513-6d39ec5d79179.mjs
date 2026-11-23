// vite.config.js
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "file:///F:/%E6%9C%80%E6%96%B0%E9%A1%B9%E7%9B%AE%E7%BD%91%E7%AB%99/my-enterprise-website/node_modules/vite/dist/node/index.js";
import vue from "file:///F:/%E6%9C%80%E6%96%B0%E9%A1%B9%E7%9B%AE%E7%BD%91%E7%AB%99/my-enterprise-website/node_modules/@vitejs/plugin-vue/dist/index.mjs";
var __vite_injected_original_import_meta_url = "file:///F:/%E6%9C%80%E6%96%B0%E9%A1%B9%E7%9B%AE%E7%BD%91%E7%AB%99/my-enterprise-website/vite.config.js";
var vite_config_default = defineConfig({
  // 基础路径配置
  base: "/",
  plugins: [
    vue()
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
    }
  },
  // 构建优化
  build: {
    // 启用 CSS 代码分割
    cssCodeSplit: true,
    // 构建目标
    target: "es2015",
    // chunk 大小警告限制（kb）
    chunkSizeWarningLimit: 1e3,
    // Rollup 配置
    rollupOptions: {
      output: {
        // 手动分包策略
        manualChunks: {
          // Vue 核心库
          "vue-vendor": ["vue", "vue-router"],
          // 多语言包（单独分离，按需加载）
          "locales": ["./src/locales/index.js"]
        },
        // 资源文件命名
        chunkFileNames: "js/[name]-[hash].js",
        entryFileNames: "js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          if (/\.(png|jpe?g|gif|svg|webp)$/.test(assetInfo.name)) {
            return "images/[name]-[hash][extname]";
          }
          if (/\.css$/.test(assetInfo.name)) {
            return "css/[name]-[hash][extname]";
          }
          if (/\.(woff2?|eot|ttf|otf)$/.test(assetInfo.name)) {
            return "fonts/[name]-[hash][extname]";
          }
          return "assets/[name]-[hash][extname]";
        }
      }
    },
    // 压缩配置
    minify: "terser",
    terserOptions: {
      compress: {
        // 生产环境移除 console
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  // 开发服务器配置
  server: {
    port: 5173,
    // 自动打开浏览器
    open: false
    // 代理配置（如果需要）
    // proxy: {
    //   '/api': {
    //     target: 'http://your-backend.com',
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, '')
    //   }
    // }
  },
  // 优化依赖预构建
  optimizeDeps: {
    include: ["vue", "vue-router"]
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJGOlxcXFxcdTY3MDBcdTY1QjBcdTk4NzlcdTc2RUVcdTdGNTFcdTdBRDlcXFxcbXktZW50ZXJwcmlzZS13ZWJzaXRlXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJGOlxcXFxcdTY3MDBcdTY1QjBcdTk4NzlcdTc2RUVcdTdGNTFcdTdBRDlcXFxcbXktZW50ZXJwcmlzZS13ZWJzaXRlXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9GOi8lRTYlOUMlODAlRTYlOTYlQjAlRTklQTElQjklRTclOUIlQUUlRTclQkQlOTElRTclQUIlOTkvbXktZW50ZXJwcmlzZS13ZWJzaXRlL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgVVJMIH0gZnJvbSAnbm9kZTp1cmwnXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJ1xuaW1wb3J0IHZ1ZSBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUnXG5cbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICAvLyBcdTU3RkFcdTc4NDBcdThERUZcdTVGODRcdTkxNERcdTdGNkVcbiAgYmFzZTogJy8nLFxuXG4gIHBsdWdpbnM6IFtcbiAgICB2dWUoKSxcbiAgXSxcbiAgcmVzb2x2ZToge1xuICAgIGFsaWFzOiB7XG4gICAgICAnQCc6IGZpbGVVUkxUb1BhdGgobmV3IFVSTCgnLi9zcmMnLCBpbXBvcnQubWV0YS51cmwpKVxuICAgIH1cbiAgfSxcblxuICAvLyBcdTY3ODRcdTVFRkFcdTRGMThcdTUzMTZcbiAgYnVpbGQ6IHtcbiAgICAvLyBcdTU0MkZcdTc1MjggQ1NTIFx1NEVFM1x1NzgwMVx1NTIwNlx1NTI3MlxuICAgIGNzc0NvZGVTcGxpdDogdHJ1ZSxcblxuICAgIC8vIFx1Njc4NFx1NUVGQVx1NzZFRVx1NjgwN1xuICAgIHRhcmdldDogJ2VzMjAxNScsXG5cbiAgICAvLyBjaHVuayBcdTU5MjdcdTVDMEZcdThCNjZcdTU0NEFcdTk2NTBcdTUyMzZcdUZGMDhrYlx1RkYwOVxuICAgIGNodW5rU2l6ZVdhcm5pbmdMaW1pdDogMTAwMCxcblxuICAgIC8vIFJvbGx1cCBcdTkxNERcdTdGNkVcbiAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICBvdXRwdXQ6IHtcbiAgICAgICAgLy8gXHU2MjRCXHU1MkE4XHU1MjA2XHU1MzA1XHU3QjU2XHU3NTY1XG4gICAgICAgIG1hbnVhbENodW5rczoge1xuICAgICAgICAgIC8vIFZ1ZSBcdTY4MzhcdTVGQzNcdTVFOTNcbiAgICAgICAgICAndnVlLXZlbmRvcic6IFsndnVlJywgJ3Z1ZS1yb3V0ZXInXSxcbiAgICAgICAgICAvLyBcdTU5MUFcdThCRURcdThBMDBcdTUzMDVcdUZGMDhcdTUzNTVcdTcyRUNcdTUyMDZcdTc5QkJcdUZGMENcdTYzMDlcdTk3MDBcdTUyQTBcdThGN0RcdUZGMDlcbiAgICAgICAgICAnbG9jYWxlcyc6IFsnLi9zcmMvbG9jYWxlcy9pbmRleC5qcyddLFxuICAgICAgICB9LFxuICAgICAgICAvLyBcdThENDRcdTZFOTBcdTY1ODdcdTRFRjZcdTU0N0RcdTU0MERcbiAgICAgICAgY2h1bmtGaWxlTmFtZXM6ICdqcy9bbmFtZV0tW2hhc2hdLmpzJyxcbiAgICAgICAgZW50cnlGaWxlTmFtZXM6ICdqcy9bbmFtZV0tW2hhc2hdLmpzJyxcbiAgICAgICAgYXNzZXRGaWxlTmFtZXM6IChhc3NldEluZm8pID0+IHtcbiAgICAgICAgICAvLyBcdTU2RkVcdTcyNDdcdTY1ODdcdTRFRjZcbiAgICAgICAgICBpZiAoL1xcLihwbmd8anBlP2d8Z2lmfHN2Z3x3ZWJwKSQvLnRlc3QoYXNzZXRJbmZvLm5hbWUpKSB7XG4gICAgICAgICAgICByZXR1cm4gJ2ltYWdlcy9bbmFtZV0tW2hhc2hdW2V4dG5hbWVdJ1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBDU1MgXHU2NTg3XHU0RUY2XG4gICAgICAgICAgaWYgKC9cXC5jc3MkLy50ZXN0KGFzc2V0SW5mby5uYW1lKSkge1xuICAgICAgICAgICAgcmV0dXJuICdjc3MvW25hbWVdLVtoYXNoXVtleHRuYW1lXSdcbiAgICAgICAgICB9XG4gICAgICAgICAgLy8gXHU1QjU3XHU0RjUzXHU2NTg3XHU0RUY2XG4gICAgICAgICAgaWYgKC9cXC4od29mZjI/fGVvdHx0dGZ8b3RmKSQvLnRlc3QoYXNzZXRJbmZvLm5hbWUpKSB7XG4gICAgICAgICAgICByZXR1cm4gJ2ZvbnRzL1tuYW1lXS1baGFzaF1bZXh0bmFtZV0nXG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybiAnYXNzZXRzL1tuYW1lXS1baGFzaF1bZXh0bmFtZV0nXG4gICAgICAgIH0sXG4gICAgICB9XG4gICAgfSxcblxuICAgIC8vIFx1NTM4Qlx1N0YyOVx1OTE0RFx1N0Y2RVxuICAgIG1pbmlmeTogJ3RlcnNlcicsXG4gICAgdGVyc2VyT3B0aW9uczoge1xuICAgICAgY29tcHJlc3M6IHtcbiAgICAgICAgLy8gXHU3NTFGXHU0RUE3XHU3M0FGXHU1ODgzXHU3OUZCXHU5NjY0IGNvbnNvbGVcbiAgICAgICAgZHJvcF9jb25zb2xlOiB0cnVlLFxuICAgICAgICBkcm9wX2RlYnVnZ2VyOiB0cnVlLFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuXG4gIC8vIFx1NUYwMFx1NTNEMVx1NjcwRFx1NTJBMVx1NTY2OFx1OTE0RFx1N0Y2RVxuICBzZXJ2ZXI6IHtcbiAgICBwb3J0OiA1MTczLFxuICAgIC8vIFx1ODFFQVx1NTJBOFx1NjI1M1x1NUYwMFx1NkQ0Rlx1ODlDOFx1NTY2OFxuICAgIG9wZW46IGZhbHNlLFxuICAgIC8vIFx1NEVFM1x1NzQwNlx1OTE0RFx1N0Y2RVx1RkYwOFx1NTk4Mlx1Njc5Q1x1OTcwMFx1ODk4MVx1RkYwOVxuICAgIC8vIHByb3h5OiB7XG4gICAgLy8gICAnL2FwaSc6IHtcbiAgICAvLyAgICAgdGFyZ2V0OiAnaHR0cDovL3lvdXItYmFja2VuZC5jb20nLFxuICAgIC8vICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgLy8gICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9hcGkvLCAnJylcbiAgICAvLyAgIH1cbiAgICAvLyB9XG4gIH0sXG5cbiAgLy8gXHU0RjE4XHU1MzE2XHU0RjlEXHU4RDU2XHU5ODg0XHU2Nzg0XHU1RUZBXG4gIG9wdGltaXplRGVwczoge1xuICAgIGluY2x1ZGU6IFsndnVlJywgJ3Z1ZS1yb3V0ZXInXSxcbiAgfSxcbn0pXG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXFVLFNBQVMsZUFBZSxXQUFXO0FBQ3hXLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sU0FBUztBQUYySixJQUFNLDJDQUEyQztBQUs1TixJQUFPLHNCQUFRLGFBQWE7QUFBQTtBQUFBLEVBRTFCLE1BQU07QUFBQSxFQUVOLFNBQVM7QUFBQSxJQUNQLElBQUk7QUFBQSxFQUNOO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxPQUFPO0FBQUEsTUFDTCxLQUFLLGNBQWMsSUFBSSxJQUFJLFNBQVMsd0NBQWUsQ0FBQztBQUFBLElBQ3REO0FBQUEsRUFDRjtBQUFBO0FBQUEsRUFHQSxPQUFPO0FBQUE7QUFBQSxJQUVMLGNBQWM7QUFBQTtBQUFBLElBR2QsUUFBUTtBQUFBO0FBQUEsSUFHUix1QkFBdUI7QUFBQTtBQUFBLElBR3ZCLGVBQWU7QUFBQSxNQUNiLFFBQVE7QUFBQTtBQUFBLFFBRU4sY0FBYztBQUFBO0FBQUEsVUFFWixjQUFjLENBQUMsT0FBTyxZQUFZO0FBQUE7QUFBQSxVQUVsQyxXQUFXLENBQUMsd0JBQXdCO0FBQUEsUUFDdEM7QUFBQTtBQUFBLFFBRUEsZ0JBQWdCO0FBQUEsUUFDaEIsZ0JBQWdCO0FBQUEsUUFDaEIsZ0JBQWdCLENBQUMsY0FBYztBQUU3QixjQUFJLDhCQUE4QixLQUFLLFVBQVUsSUFBSSxHQUFHO0FBQ3RELG1CQUFPO0FBQUEsVUFDVDtBQUVBLGNBQUksU0FBUyxLQUFLLFVBQVUsSUFBSSxHQUFHO0FBQ2pDLG1CQUFPO0FBQUEsVUFDVDtBQUVBLGNBQUksMEJBQTBCLEtBQUssVUFBVSxJQUFJLEdBQUc7QUFDbEQsbUJBQU87QUFBQSxVQUNUO0FBQ0EsaUJBQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBR0EsUUFBUTtBQUFBLElBQ1IsZUFBZTtBQUFBLE1BQ2IsVUFBVTtBQUFBO0FBQUEsUUFFUixjQUFjO0FBQUEsUUFDZCxlQUFlO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBO0FBQUEsRUFHQSxRQUFRO0FBQUEsSUFDTixNQUFNO0FBQUE7QUFBQSxJQUVOLE1BQU07QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFTUjtBQUFBO0FBQUEsRUFHQSxjQUFjO0FBQUEsSUFDWixTQUFTLENBQUMsT0FBTyxZQUFZO0FBQUEsRUFDL0I7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
