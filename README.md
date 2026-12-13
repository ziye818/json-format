# JSON//LAB

一个具有科技感的在线 JSON 工作台，支持格式化、压缩、校验与树状结构预览。

## 功能

- JSON 格式化 / 压缩，支持 2 空格、4 空格与 Tab 缩进
- 实时语法校验，错误位置精确到行列
- PRETTY / TREE 双视图，树状结构支持展开与收起
- 键名排序、复制、下载、拖拽导入、示例数据
- 中文 / English 双语界面，自动记忆语言偏好
- 快捷键：`Ctrl + Enter` 格式化、`Ctrl + Shift + M` 压缩、`Ctrl + O` 导入、`Ctrl + Shift + K` 清空
- 所有数据仅在浏览器本地处理，不会上传到服务器

## 运行

直接双击打开 `index.html` 即可。

或者启动一个本地静态服务器：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 文件结构

```text
index.html   页面结构
styles.css   视觉样式与响应式布局
script.js    解析、校验、高亮、树状视图与交互逻辑
```
