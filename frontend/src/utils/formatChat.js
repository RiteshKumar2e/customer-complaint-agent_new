const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escape text so it can be placed inside HTML as plain characters. */
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);

/**
 * Turn the chatbot's light markdown (**bold**, *italic*, `code`, lists, line
 * breaks) into HTML. The text is escaped first, so any HTML in a message
 * (from the user or echoed by the AI) is shown as text, never rendered.
 */
export function formatMessageText(text) {
  if (!text) return "";

  let formatted = escapeHtml(text);
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  formatted = formatted.replace(/\*(.+?)\*/g, "<em>$1</em>");
  formatted = formatted.replace(/`(.+?)`/g, "<code>$1</code>");
  formatted = formatted.replace(/\n/g, "<br>");
  formatted = formatted.replace(/^(\d+)\.\s+(.+)$/gm, '<div class="list-item">$1. $2</div>');
  formatted = formatted.replace(/^[-*]\s+(.+)$/gm, '<div class="list-item">• $1</div>');
  return formatted;
}
