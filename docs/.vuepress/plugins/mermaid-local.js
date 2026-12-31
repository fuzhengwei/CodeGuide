// mermaid 支持（本地版）
// fence 规则取自 vuepress-plugin-mermaidjs，组件用 docs/.vuepress/components/Mermaid.vue
// （官方插件的组件只取 slot 第一个 text 节点，图源码含引号被 Vue 拆分后会截断，故本地重写组件）
const path = require('path')

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

module.exports = (options, ctx) => {
  return {
    extendMarkdown: md => {
      const fence = md.renderer.rules.fence;
      md.renderer.rules.fence = (...args) => {
        const [tokens, idx] = args;
        const token = tokens[idx];
        if (token.info === 'mermaid') {
          // v-pre 禁止 Vue 把图源码里的 {{...}} 当插值编译；
          // 转义 < > 保留为文本，避免 <br/> 被解析成真实 DOM 节点导致 mermaid 源码丢行
          return `<mermaid v-pre>${escapeHtml(token.content)}</mermaid>`
        } else {
          const rawCode = fence(...args);
          return `${rawCode}`
        }
      };
    }
  }
}
