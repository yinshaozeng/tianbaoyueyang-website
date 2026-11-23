// vite.config.js
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "file:///sessions/jolly-gracious-hamilton/mnt/my-enterprise-website/node_modules/vite/dist/node/index.js";
import vue from "file:///sessions/jolly-gracious-hamilton/mnt/my-enterprise-website/node_modules/@vitejs/plugin-vue/dist/index.mjs";
var __vite_injected_original_import_meta_url = "file:///sessions/jolly-gracious-hamilton/mnt/my-enterprise-website/vite.config.js";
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvc2Vzc2lvbnMvam9sbHktZ3JhY2lvdXMtaGFtaWx0b24vbW50L215LWVudGVycHJpc2Utd2Vic2l0ZVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL3Nlc3Npb25zL2pvbGx5LWdyYWNpb3VzLWhhbWlsdG9uL21udC9teS1lbnRlcnByaXNlLXdlYnNpdGUvdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL3Nlc3Npb25zL2pvbGx5LWdyYWNpb3VzLWhhbWlsdG9uL21udC9teS1lbnRlcnByaXNlLXdlYnNpdGUvdml0ZS5jb25maWcuanNcIjtpbXBvcnQgeyBmaWxlVVJMVG9QYXRoLCBVUkwgfSBmcm9tICdub2RlOnVybCdcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gJ3ZpdGUnXG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSdcblxuLy8gaHR0cHM6Ly92aXRlanMuZGV2L2NvbmZpZy9cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIC8vIFx1NTdGQVx1Nzg0MFx1OERFRlx1NUY4NFx1OTE0RFx1N0Y2RVxuICBiYXNlOiAnLycsXG5cbiAgcGx1Z2luczogW1xuICAgIHZ1ZSgpLFxuICBdLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IHtcbiAgICAgICdAJzogZmlsZVVSTFRvUGF0aChuZXcgVVJMKCcuL3NyYycsIGltcG9ydC5tZXRhLnVybCkpXG4gICAgfVxuICB9LFxuXG4gIC8vIFx1Njc4NFx1NUVGQVx1NEYxOFx1NTMxNlxuICBidWlsZDoge1xuICAgIC8vIFx1NTQyRlx1NzUyOCBDU1MgXHU0RUUzXHU3ODAxXHU1MjA2XHU1MjcyXG4gICAgY3NzQ29kZVNwbGl0OiB0cnVlLFxuXG4gICAgLy8gXHU2Nzg0XHU1RUZBXHU3NkVFXHU2ODA3XG4gICAgdGFyZ2V0OiAnZXMyMDE1JyxcblxuICAgIC8vIGNodW5rIFx1NTkyN1x1NUMwRlx1OEI2Nlx1NTQ0QVx1OTY1MFx1NTIzNlx1RkYwOGtiXHVGRjA5XG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAxMDAwLFxuXG4gICAgLy8gUm9sbHVwIFx1OTE0RFx1N0Y2RVxuICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgIG91dHB1dDoge1xuICAgICAgICAvLyBcdTYyNEJcdTUyQThcdTUyMDZcdTUzMDVcdTdCNTZcdTc1NjVcbiAgICAgICAgbWFudWFsQ2h1bmtzOiB7XG4gICAgICAgICAgLy8gVnVlIFx1NjgzOFx1NUZDM1x1NUU5M1xuICAgICAgICAgICd2dWUtdmVuZG9yJzogWyd2dWUnLCAndnVlLXJvdXRlciddLFxuICAgICAgICAgIC8vIFx1NTkxQVx1OEJFRFx1OEEwMFx1NTMwNVx1RkYwOFx1NTM1NVx1NzJFQ1x1NTIwNlx1NzlCQlx1RkYwQ1x1NjMwOVx1OTcwMFx1NTJBMFx1OEY3RFx1RkYwOVxuICAgICAgICAgICdsb2NhbGVzJzogWycuL3NyYy9sb2NhbGVzL2luZGV4LmpzJ10sXG4gICAgICAgIH0sXG4gICAgICAgIC8vIFx1OEQ0NFx1NkU5MFx1NjU4N1x1NEVGNlx1NTQ3RFx1NTQwRFxuICAgICAgICBjaHVua0ZpbGVOYW1lczogJ2pzL1tuYW1lXS1baGFzaF0uanMnLFxuICAgICAgICBlbnRyeUZpbGVOYW1lczogJ2pzL1tuYW1lXS1baGFzaF0uanMnLFxuICAgICAgICBhc3NldEZpbGVOYW1lczogKGFzc2V0SW5mbykgPT4ge1xuICAgICAgICAgIC8vIFx1NTZGRVx1NzI0N1x1NjU4N1x1NEVGNlxuICAgICAgICAgIGlmICgvXFwuKHBuZ3xqcGU/Z3xnaWZ8c3ZnfHdlYnApJC8udGVzdChhc3NldEluZm8ubmFtZSkpIHtcbiAgICAgICAgICAgIHJldHVybiAnaW1hZ2VzL1tuYW1lXS1baGFzaF1bZXh0bmFtZV0nXG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIENTUyBcdTY1ODdcdTRFRjZcbiAgICAgICAgICBpZiAoL1xcLmNzcyQvLnRlc3QoYXNzZXRJbmZvLm5hbWUpKSB7XG4gICAgICAgICAgICByZXR1cm4gJ2Nzcy9bbmFtZV0tW2hhc2hdW2V4dG5hbWVdJ1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBcdTVCNTdcdTRGNTNcdTY1ODdcdTRFRjZcbiAgICAgICAgICBpZiAoL1xcLih3b2ZmMj98ZW90fHR0ZnxvdGYpJC8udGVzdChhc3NldEluZm8ubmFtZSkpIHtcbiAgICAgICAgICAgIHJldHVybiAnZm9udHMvW25hbWVdLVtoYXNoXVtleHRuYW1lXSdcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuICdhc3NldHMvW25hbWVdLVtoYXNoXVtleHRuYW1lXSdcbiAgICAgICAgfSxcbiAgICAgIH1cbiAgICB9LFxuXG4gICAgLy8gXHU1MzhCXHU3RjI5XHU5MTREXHU3RjZFXG4gICAgbWluaWZ5OiAndGVyc2VyJyxcbiAgICB0ZXJzZXJPcHRpb25zOiB7XG4gICAgICBjb21wcmVzczoge1xuICAgICAgICAvLyBcdTc1MUZcdTRFQTdcdTczQUZcdTU4ODNcdTc5RkJcdTk2NjQgY29uc29sZVxuICAgICAgICBkcm9wX2NvbnNvbGU6IHRydWUsXG4gICAgICAgIGRyb3BfZGVidWdnZXI6IHRydWUsXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG5cbiAgLy8gXHU1RjAwXHU1M0QxXHU2NzBEXHU1MkExXHU1NjY4XHU5MTREXHU3RjZFXG4gIHNlcnZlcjoge1xuICAgIHBvcnQ6IDUxNzMsXG4gICAgLy8gXHU4MUVBXHU1MkE4XHU2MjUzXHU1RjAwXHU2RDRGXHU4OUM4XHU1NjY4XG4gICAgb3BlbjogZmFsc2UsXG4gICAgLy8gXHU0RUUzXHU3NDA2XHU5MTREXHU3RjZFXHVGRjA4XHU1OTgyXHU2NzlDXHU5NzAwXHU4OTgxXHVGRjA5XG4gICAgLy8gcHJveHk6IHtcbiAgICAvLyAgICcvYXBpJzoge1xuICAgIC8vICAgICB0YXJnZXQ6ICdodHRwOi8veW91ci1iYWNrZW5kLmNvbScsXG4gICAgLy8gICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAvLyAgICAgcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL2FwaS8sICcnKVxuICAgIC8vICAgfVxuICAgIC8vIH1cbiAgfSxcblxuICAvLyBcdTRGMThcdTUzMTZcdTRGOURcdThENTZcdTk4ODRcdTY3ODRcdTVFRkFcbiAgb3B0aW1pemVEZXBzOiB7XG4gICAgaW5jbHVkZTogWyd2dWUnLCAndnVlLXJvdXRlciddLFxuICB9LFxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVcsU0FBUyxlQUFlLFdBQVc7QUFDdFksU0FBUyxvQkFBb0I7QUFDN0IsT0FBTyxTQUFTO0FBRjhNLElBQU0sMkNBQTJDO0FBSy9RLElBQU8sc0JBQVEsYUFBYTtBQUFBO0FBQUEsRUFFMUIsTUFBTTtBQUFBLEVBRU4sU0FBUztBQUFBLElBQ1AsSUFBSTtBQUFBLEVBQ047QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLEtBQUssY0FBYyxJQUFJLElBQUksU0FBUyx3Q0FBZSxDQUFDO0FBQUEsSUFDdEQ7QUFBQSxFQUNGO0FBQUE7QUFBQSxFQUdBLE9BQU87QUFBQTtBQUFBLElBRUwsY0FBYztBQUFBO0FBQUEsSUFHZCxRQUFRO0FBQUE7QUFBQSxJQUdSLHVCQUF1QjtBQUFBO0FBQUEsSUFHdkIsZUFBZTtBQUFBLE1BQ2IsUUFBUTtBQUFBO0FBQUEsUUFFTixjQUFjO0FBQUE7QUFBQSxVQUVaLGNBQWMsQ0FBQyxPQUFPLFlBQVk7QUFBQTtBQUFBLFVBRWxDLFdBQVcsQ0FBQyx3QkFBd0I7QUFBQSxRQUN0QztBQUFBO0FBQUEsUUFFQSxnQkFBZ0I7QUFBQSxRQUNoQixnQkFBZ0I7QUFBQSxRQUNoQixnQkFBZ0IsQ0FBQyxjQUFjO0FBRTdCLGNBQUksOEJBQThCLEtBQUssVUFBVSxJQUFJLEdBQUc7QUFDdEQsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSxTQUFTLEtBQUssVUFBVSxJQUFJLEdBQUc7QUFDakMsbUJBQU87QUFBQSxVQUNUO0FBRUEsY0FBSSwwQkFBMEIsS0FBSyxVQUFVLElBQUksR0FBRztBQUNsRCxtQkFBTztBQUFBLFVBQ1Q7QUFDQSxpQkFBTztBQUFBLFFBQ1Q7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBO0FBQUEsSUFHQSxRQUFRO0FBQUEsSUFDUixlQUFlO0FBQUEsTUFDYixVQUFVO0FBQUE7QUFBQSxRQUVSLGNBQWM7QUFBQSxRQUNkLGVBQWU7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUE7QUFBQSxFQUdBLFFBQVE7QUFBQSxJQUNOLE1BQU07QUFBQTtBQUFBLElBRU4sTUFBTTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQVNSO0FBQUE7QUFBQSxFQUdBLGNBQWM7QUFBQSxJQUNaLFNBQVMsQ0FBQyxPQUFPLFlBQVk7QUFBQSxFQUMvQjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbXQp9Cg==
