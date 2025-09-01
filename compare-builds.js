// 构建对比脚本
const fs = require('fs');
const path = require('path');

console.log('🔍 VeriGold 开发环境 vs 生产环境构建对比');
console.log('==========================================');

// 检查当前构建（开发环境）
if (fs.existsSync('dist/index.html')) {
  const devHtml = fs.readFileSync('dist/index.html', 'utf8');
  console.log('\n📦 当前构建 (开发环境):');
  console.log('   标题:', devHtml.match(/<title>(.*?)<\/title>/)?.[1] || '未找到');
  console.log('   基础路径:', devHtml.includes('href="/') ? '相对路径 (/)' : '绝对路径');
  console.log('   资源文件:');
  
  const assets = fs.readdirSync('dist/assets');
  assets.forEach(asset => {
    const stats = fs.statSync(path.join('dist/assets', asset));
    const size = (stats.size / 1024).toFixed(2);
    console.log(`     - ${asset} (${size} KB)`);
  });
}

// 环境配置对比
console.log('\n⚙️ 环境配置对比:');

const devEnv = fs.existsSync('env.development') ? 
  fs.readFileSync('env.development', 'utf8') : '文件不存在';
const prodEnv = fs.existsSync('env.production') ? 
  fs.readFileSync('env.production', 'utf8') : '文件不存在';

console.log('\n开发环境配置:');
devEnv.split('\n').forEach(line => {
  if (line.trim() && !line.startsWith('#')) {
    console.log(`   ${line}`);
  }
});

console.log('\n生产环境配置:');
prodEnv.split('\n').forEach(line => {
  if (line.trim() && !line.startsWith('#')) {
    console.log(`   ${line}`);
  }
});

console.log('\n🎯 主要差异:');
console.log('   1. 开发环境: 使用相对路径 (/), 包含 sourcemap');
console.log('   2. 生产环境: 使用绝对路径 (https://verigold.ai), 无 sourcemap');
console.log('   3. 开发环境: API 代理到本地后端');
console.log('   4. 生产环境: API 直接访问 verigold.ai');

console.log('\n✅ 开发环境构建完成！');
console.log('   文件位置: dist/');
console.log('   预览命令: npm run preview');
console.log('   部署: 可直接部署到任何支持静态文件的服务器'); 