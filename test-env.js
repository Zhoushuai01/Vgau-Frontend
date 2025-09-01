// 环境配置测试脚本
const fs = require('fs');
const path = require('path');

console.log('🔍 VeriGold 环境配置测试');
console.log('========================');

// 检查环境文件
const envFiles = ['env.development', 'env.production'];
envFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} 存在`);
    const content = fs.readFileSync(file, 'utf8');
    console.log(`   内容预览: ${content.split('\n')[0]}`);
  } else {
    console.log(`❌ ${file} 不存在`);
  }
});

// 检查配置文件
const configFiles = [
  'vite.config.js',
  'package.json',
  'src/config/env.js',
  'src/constants.js'
];

configFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} 存在`);
  } else {
    console.log(`❌ ${file} 不存在`);
  }
});

// 检查构建目录
if (fs.existsSync('dist')) {
  console.log('✅ dist 目录存在');
  const distFiles = fs.readdirSync('dist');
  console.log(`   包含 ${distFiles.length} 个文件`);
} else {
  console.log('❌ dist 目录不存在');
}

console.log('\n📋 可用的 npm 脚本:');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
Object.keys(packageJson.scripts).forEach(script => {
  console.log(`   npm run ${script}`);
});

console.log('\n🎯 环境配置完成！');
console.log('开发环境: npm run dev');
console.log('生产构建: npm run build');
console.log('生产预览: npm run preview'); 