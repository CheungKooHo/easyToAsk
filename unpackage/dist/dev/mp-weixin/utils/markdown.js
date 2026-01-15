"use strict";
const common_vendor = require("../common/vendor.js");
common_vendor.marked.setOptions({
  breaks: true,
  // 支持 GitHub 风格的换行（单个换行符也会换行）
  gfm: true
  // 启用 GitHub Flavored Markdown
});
function addStyles(html) {
  let styled = html;
  const addStyleToTag = (tag, style) => {
    const regex = new RegExp(`<${tag}([^>]*)>`, "gi");
    return styled.replace(regex, (match, attrs) => {
      if (attrs && attrs.includes("style=")) {
        return match.replace(/style="([^"]*)"/, `style="$1; ${style}"`);
      } else {
        return `<${tag}${attrs} style="${style}">`;
      }
    });
  };
  styled = addStyleToTag(
    "h1",
    "font-size: 36rpx; font-weight: bold; margin: 30rpx 0 20rpx 0; color: #333; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "h2",
    "font-size: 32rpx; font-weight: bold; margin: 28rpx 0 18rpx 0; color: #333; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "h3",
    "font-size: 30rpx; font-weight: bold; margin: 24rpx 0 16rpx 0; color: #444; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "h4",
    "font-size: 28rpx; font-weight: bold; margin: 22rpx 0 14rpx 0; color: #444; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "h5",
    "font-size: 26rpx; font-weight: bold; margin: 20rpx 0 12rpx 0; color: #555; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "h6",
    "font-size: 24rpx; font-weight: bold; margin: 18rpx 0 10rpx 0; color: #555; line-height: 1.4;"
  );
  styled = addStyleToTag(
    "p",
    "margin: 16rpx 0; line-height: 48rpx; color: #333;"
  );
  styled = addStyleToTag("ul", "margin: 12rpx 0; padding-left: 12rpx;");
  styled = addStyleToTag("ol", "margin: 12rpx 0; padding-left: 12rpx;");
  styled = addStyleToTag("li", "margin: 8rpx 0; line-height: 16rpx;");
  styled = styled.replace(
    /<pre([^>]*)><code([^>]*)>/gi,
    `<pre$1 style="background-color: #f5f5f5; padding: 20rpx; border-radius: 8rpx; overflow-x: auto; margin: 20rpx 0; border-left: 4rpx solid #007aff;"><code$2 style="background-color: transparent; padding: 0; font-family: 'Courier New', monospace; font-size: 24rpx; white-space: pre-wrap; word-wrap: break-word;">`
  );
  styled = addStyleToTag(
    "pre",
    "background-color: #f5f5f5; padding: 20rpx; border-radius: 8rpx; overflow-x: auto; margin: 20rpx 0; border-left: 4rpx solid #007aff;"
  );
  styled = styled.replace(/<code(?!.*<\/pre>)([^>]*)>/gi, (match, attrs) => {
    if (!match.includes("background-color: transparent")) {
      return `<code${attrs} style="background-color: #f5f5f5; padding: 4rpx 8rpx; border-radius: 4rpx; font-family: 'Courier New', monospace; font-size: 24rpx; color: #e83e8c;">`;
    }
    return match;
  });
  styled = addStyleToTag(
    "blockquote",
    "border-left: 4rpx solid #007aff; padding: 16rpx 20rpx; margin: 20rpx 0; color: #666; background-color: #f9f9f9; border-radius: 4rpx;"
  );
  styled = addStyleToTag(
    "table",
    "width: 100%; border-collapse: collapse; margin: 20rpx 0; border: 1rpx solid #e0e0e0;"
  );
  styled = addStyleToTag(
    "th",
    "padding: 12rpx; text-align: left; border: 1rpx solid #e0e0e0; font-weight: bold; background-color: #f5f5f5;"
  );
  styled = addStyleToTag("td", "padding: 12rpx; border: 1rpx solid #e0e0e0;");
  styled = styled.replace(
    /<hr([^>]*)>/gi,
    '<hr$1 style="border: none; border-top: 2rpx solid #e0e0e0; margin: 30rpx 0;">'
  );
  styled = styled.replace(/<a\s+([^>]*)>/gi, (match, attrs) => {
    if (attrs.includes("style=")) {
      return match.replace(
        /style="([^"]*)"/,
        'style="$1; color: #007aff; text-decoration: underline;"'
      );
    } else {
      return `<a ${attrs} style="color: #007aff; text-decoration: underline;">`;
    }
  });
  styled = addStyleToTag("strong", "font-weight: bold; color: #333;");
  styled = addStyleToTag("em", "font-style: italic;");
  styled = addStyleToTag("del", "text-decoration: line-through; color: #999;");
  return styled;
}
function markdownToHtml(markdown) {
  if (!markdown)
    return "";
  try {
    let html = common_vendor.marked.parse(markdown);
    html = addStyles(html);
    return html;
  } catch (error) {
    common_vendor.index.__f__("error", "at utils/markdown.js:155", "Markdown 解析错误:", error);
    try {
      return addStyles(simpleMarkdownParser(markdown));
    } catch (e) {
      return escapeHtml(markdown);
    }
  }
}
function simpleMarkdownParser(markdown) {
  let html = markdown;
  html = escapeHtml(html);
  html = html.replace(/^### (.*$)/gim, "<h3>$1</h3>");
  html = html.replace(/^## (.*$)/gim, "<h2>$1</h2>");
  html = html.replace(/^# (.*$)/gim, "<h1>$1</h1>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/^[\-\*]\s+(.+)$/gim, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>)/s, "<ul>$1</ul>");
  const lines = html.split("\n\n");
  html = lines.map((line) => {
    line = line.trim();
    if (!line || line.startsWith("<"))
      return line;
    return `<p>${line}</p>`;
  }).join("");
  return html;
}
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
exports.markdownToHtml = markdownToHtml;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/markdown.js.map
