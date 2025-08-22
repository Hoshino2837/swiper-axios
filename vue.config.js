const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      // 代理以 /github 开头的请求
      '/github': {
        target: 'https://github.com', 
        changeOrigin: true,
        pathRewrite: { '^/github': '' } // 去掉 /github 前缀
      }
    }
  }
})
