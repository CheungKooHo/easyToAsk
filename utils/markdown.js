/**
 * Markdown 解析工具
 * 使用 marked 库进行 Markdown 解析，并添加适合小程序的样式
 */

// 导入 marked 库
import { marked } from 'marked';

// 配置 marked 选项
marked.setOptions({
  breaks: true, // 支持 GitHub 风格的换行（单个换行符也会换行）
  gfm: true, // 启用 GitHub Flavored Markdown
});

/**
 * 为 HTML 添加小程序样式
 * @param {string} html - 原始 HTML
 * @returns {string} 添加样式后的 HTML
 */
function addStyles(html) {
  // 为各种元素添加内联样式（小程序 rich-text 需要内联样式）
  let styled = html;

  // 辅助函数：为标签添加样式（处理已有属性的情况）
  const addStyleToTag = (tag, style) => {
    // 匹配标签，可能已有属性
    const regex = new RegExp(`<${tag}([^>]*)>`, 'gi');
    return styled.replace(regex, (match, attrs) => {
      // 如果已有 style 属性，合并；否则添加
      if (attrs && attrs.includes('style=')) {
        return match.replace(/style="([^"]*)"/, `style="$1; ${style}"`);
      } else {
        return `<${tag}${attrs} style="${style}">`;
      }
    });
  };

  // 标题样式
  styled = addStyleToTag(
    'h1',
    'font-size: 36rpx; font-weight: bold; margin: 30rpx 0 20rpx 0; color: #333; line-height: 1.4;'
  );
  styled = addStyleToTag(
    'h2',
    'font-size: 32rpx; font-weight: bold; margin: 28rpx 0 18rpx 0; color: #333; line-height: 1.4;'
  );
  styled = addStyleToTag(
    'h3',
    'font-size: 30rpx; font-weight: bold; margin: 24rpx 0 16rpx 0; color: #444; line-height: 1.4;'
  );
  styled = addStyleToTag(
    'h4',
    'font-size: 28rpx; font-weight: bold; margin: 22rpx 0 14rpx 0; color: #444; line-height: 1.4;'
  );
  styled = addStyleToTag(
    'h5',
    'font-size: 26rpx; font-weight: bold; margin: 20rpx 0 12rpx 0; color: #555; line-height: 1.4;'
  );
  styled = addStyleToTag(
    'h6',
    'font-size: 24rpx; font-weight: bold; margin: 18rpx 0 10rpx 0; color: #555; line-height: 1.4;'
  );

  // 段落样式
  styled = addStyleToTag(
    'p',
    'margin: 16rpx 0; line-height: 48rpx; color: #333;'
  );

  // 列表样式
  styled = addStyleToTag('ul', 'margin: 12rpx 0; padding-left: 12rpx;');
  styled = addStyleToTag('ol', 'margin: 12rpx 0; padding-left: 12rpx;');
  styled = addStyleToTag('li', 'margin: 8rpx 0; line-height: 16rpx;');

  // 代码块样式 - pre 内的 code 需要特殊处理
  styled = styled.replace(
    /<pre([^>]*)><code([^>]*)>/gi,
    '<pre$1 style="background-color: #f5f5f5; padding: 20rpx; border-radius: 8rpx; overflow-x: auto; margin: 20rpx 0; border-left: 4rpx solid #007aff;"><code$2 style="background-color: transparent; padding: 0; font-family: \'Courier New\', monospace; font-size: 24rpx; white-space: pre-wrap; word-wrap: break-word;">'
  );

  // 单独的 pre 标签
  styled = addStyleToTag(
    'pre',
    'background-color: #f5f5f5; padding: 20rpx; border-radius: 8rpx; overflow-x: auto; margin: 20rpx 0; border-left: 4rpx solid #007aff;'
  );

  // 行内 code（不在 pre 内的）
  styled = styled.replace(/<code(?!.*<\/pre>)([^>]*)>/gi, (match, attrs) => {
    if (!match.includes('background-color: transparent')) {
      return `<code${attrs} style="background-color: #f5f5f5; padding: 4rpx 8rpx; border-radius: 4rpx; font-family: 'Courier New', monospace; font-size: 24rpx; color: #e83e8c;">`;
    }
    return match;
  });

  // 引用块样式
  styled = addStyleToTag(
    'blockquote',
    'border-left: 4rpx solid #007aff; padding: 16rpx 20rpx; margin: 20rpx 0; color: #666; background-color: #f9f9f9; border-radius: 4rpx;'
  );

  // 表格样式
  styled = addStyleToTag(
    'table',
    'width: 100%; border-collapse: collapse; margin: 20rpx 0; border: 1rpx solid #e0e0e0;'
  );
  styled = addStyleToTag(
    'th',
    'padding: 12rpx; text-align: left; border: 1rpx solid #e0e0e0; font-weight: bold; background-color: #f5f5f5;'
  );
  styled = addStyleToTag('td', 'padding: 12rpx; border: 1rpx solid #e0e0e0;');

  // 水平线样式
  styled = styled.replace(
    /<hr([^>]*)>/gi,
    '<hr$1 style="border: none; border-top: 2rpx solid #e0e0e0; margin: 30rpx 0;">'
  );

  // 链接样式 - 需要特殊处理，因为可能有 href 属性
  styled = styled.replace(/<a\s+([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes('style=')) {
      return match.replace(
        /style="([^"]*)"/,
        'style="$1; color: #007aff; text-decoration: underline;"'
      );
    } else {
      return `<a ${attrs} style="color: #007aff; text-decoration: underline;">`;
    }
  });

  // 粗体、斜体、删除线样式
  styled = addStyleToTag('strong', 'font-weight: bold; color: #333;');
  styled = addStyleToTag('em', 'font-style: italic;');
  styled = addStyleToTag('del', 'text-decoration: line-through; color: #999;');

  return styled;
}

/**
 * 将 Markdown 文本转换为 HTML
 * @param {string} markdown - Markdown 文本
 * @returns {string} HTML 字符串
 */
export function markdownToHtml(markdown) {
  if (!markdown) return '';

  try {
    // 使用 marked 解析 Markdown
    let html = marked.parse(markdown);

    // 添加小程序样式
    html = addStyles(html);

    return html;
  } catch (error) {
    console.error('Markdown 解析错误:', error);
    // 如果解析失败，使用备用解析器
    try {
      return addStyles(simpleMarkdownParser(markdown));
    } catch (e) {
      // 如果备用解析器也失败，返回转义的原始文本
      return escapeHtml(markdown);
    }
  }
}

/**
 * 简单的 Markdown 解析器（备用方案）
 */
function simpleMarkdownParser(markdown) {
  let html = markdown;

  // 转义 HTML
  html = escapeHtml(html);

  // 标题
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // 粗体
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // 列表
  html = html.replace(/^[\-\*]\s+(.+)$/gim, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

  // 段落
  const lines = html.split('\n\n');
  html = lines
    .map((line) => {
      line = line.trim();
      if (!line || line.startsWith('<')) return line;
      return `<p>${line}</p>`;
    })
    .join('');

  return html;
}

/**
 * 转义 HTML 特殊字符
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * 将 Markdown 文本转换为 rich-text 组件需要的 nodes 格式（小程序）
 * @param {string} markdown - Markdown 文本
 * @returns {string} HTML 字符串
 */
export function markdownToNodes(markdown) {
  if (!markdown) return '';
  return markdownToHtml(markdown);
}
