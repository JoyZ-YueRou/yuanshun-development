#!/bin/bash
# 双击打开远顺发展官网的本地预览。关闭这个终端窗口即停止。
cd "$(dirname "$0")" || exit 1

if ! command -v npm >/dev/null 2>&1; then
  echo "没有找到 Node.js，请先从 https://nodejs.org 安装后再双击本文件。"
  read -n 1 -s -r -p "按任意键关闭…"
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "第一次运行，正在安装依赖…"
  npm install || { read -n 1 -s -r -p "安装失败，按任意键关闭…"; exit 1; }
fi

echo "正在启动网站，稍后会自动在浏览器中打开。"
echo "关闭这个窗口即可停止预览。"
echo
exec npm run dev -- --open
