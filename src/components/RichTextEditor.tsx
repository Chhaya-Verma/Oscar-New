import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  List,
  Quote,
  Copy,
  Download,
  Smile,
  Palette,
  Mic,
  Share2,
  CheckCircle,
} from 'lucide-react';

interface RichTextEditorProps {
  initialText: string;
  onCopy: () => void;
  onDownload: () => void;
  onRecordNew: () => void;
  isCopied: boolean;
  onTextChange: (text: string) => void;
  editableText: string;
}

const EMOJI_SETS = {
  smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗'],
  hand: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🫰', '🤟', '🤘', '🤙', '👍', '👎', '👊', '✊'],
  heart: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟'],
  star: ['⭐', '🌟', '✨', '⚡', '💫', '🔥', '💥', '👑', '💎', '🎯', '🎊', '🎉', '🏆', '🎁', '🎈', '🎀'],
};

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  initialText,
  onCopy,
  onDownload,
  onRecordNew,
  isCopied,
  onTextChange,
  editableText,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string>('smileys');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [formattedContent, setFormattedContent] = useState<JSX.Element[]>([]);

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#6366f1', '#000000', '#ffffff'];

  // Parse and render formatted text
  useEffect(() => {
    const parseFormatting = (text: string) => {
      const result: JSX.Element[] = [];
      const lines = text.split('\n');

      lines.forEach((line, lineIdx) => {
        if (!line.trim()) {
          result.push(<div key={`empty-${lineIdx}`} className="h-2" />);
          return;
        }

        // Heading 1
        if (line.startsWith('# ')) {
          result.push(
            <h1 key={`h1-${lineIdx}`} className="text-3xl font-bold text-foreground mb-4 mt-4">
              {line.substring(2)}
            </h1>
          );
          return;
        }

        // Heading 2
        if (line.startsWith('## ')) {
          result.push(
            <h2 key={`h2-${lineIdx}`} className="text-2xl font-bold text-foreground mb-3 mt-3">
              {line.substring(3)}
            </h2>
          );
          return;
        }

        // List item
        if (line.startsWith('• ')) {
          result.push(
            <div key={`list-${lineIdx}`} className="flex gap-3 mb-2 ml-4">
              <span className="text-primary font-bold">•</span>
              <span className="text-foreground">{renderInlineFormatting(line.substring(2))}</span>
            </div>
          );
          return;
        }

        // Quote
        if (line.startsWith('> ')) {
          result.push(
            <div key={`quote-${lineIdx}`} className="pl-4 border-l-4 border-primary/40 bg-primary/5 py-2 my-2 rounded">
              <p className="text-foreground italic">{renderInlineFormatting(line.substring(2))}</p>
            </div>
          );
          return;
        }

        // Regular paragraph
        result.push(
          <p key={`p-${lineIdx}`} className="text-foreground leading-relaxed mb-3">
            {renderInlineFormatting(line)}
          </p>
        );
      });

      return result;
    };

    setFormattedContent(parseFormatting(editableText));
  }, [editableText]);

  const renderInlineFormatting = (text: string) => {
    const parts: (string | JSX.Element)[] = [];
    let lastIdx = 0;

    // Bold: **text**
    let boldRegex = /\*\*([^*]+)\*\*/g;
    let match;
    const boldRanges: { start: number; end: number; text: string }[] = [];
    while ((match = boldRegex.exec(text)) !== null) {
      boldRanges.push({ start: match.index, end: match.index + match[0].length, text: match[1] });
    }

    // Italic: *text*
    const italicRegex = /\*([^*]+)\*/g;
    const italicRanges: { start: number; end: number; text: string }[] = [];
    while ((match = italicRegex.exec(text)) !== null) {
      const isBold = boldRanges.some(b => b.start <= match.index && match.index < b.end);
      if (!isBold) {
        italicRanges.push({ start: match.index, end: match.index + match[0].length, text: match[1] });
      }
    }

    // Underline: __text__
    const underlineRegex = /__([^_]+)__/g;
    const underlineRanges: { start: number; end: number; text: string }[] = [];
    while ((match = underlineRegex.exec(text)) !== null) {
      underlineRanges.push({ start: match.index, end: match.index + match[0].length, text: match[1] });
    }

    let processed = text;
    let offset = 0;

    // Apply formatting (must be in correct order to maintain indices)
    const allRanges = [
      ...boldRanges.map(r => ({ ...r, type: 'bold' })),
      ...italicRanges.map(r => ({ ...r, type: 'italic' })),
      ...underlineRanges.map(r => ({ ...r, type: 'underline' })),
    ].sort((a, b) => a.start - b.start);

    let lastPos = 0;
    let keyCounter = 0;

    for (const range of allRanges) {
      if (lastPos < range.start) {
        parts.push(processed.substring(lastPos, range.start));
      }

      if (range.type === 'bold') {
        parts.push(
          <strong key={`bold-${keyCounter++}`} className="font-bold">
            {range.text}
          </strong>
        );
        lastPos = range.end;
      } else if (range.type === 'italic') {
        parts.push(
          <em key={`italic-${keyCounter++}`} className="italic">
            {range.text}
          </em>
        );
        lastPos = range.end;
      } else if (range.type === 'underline') {
        parts.push(
          <u key={`underline-${keyCounter++}`} className="underline">
            {range.text}
          </u>
        );
        lastPos = range.end;
      }
    }

    if (lastPos < processed.length) {
      parts.push(processed.substring(lastPos));
    }

    return parts.length > 0 ? parts : text;
  };

  const applyFormat = (format: string, value?: string) => {
    const selection = window.getSelection();

    if (!selection || selection.toString().length === 0) {
      if (format === 'emoji' && value) {
        onTextChange(editableText + value);
      }
      return;
    }

    const selectedText = selection.toString();
    let formattedText = '';

    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        break;
      case 'underline':
        formattedText = `__${selectedText}__`;
        break;
      case 'heading1':
        formattedText = `# ${selectedText}`;
        break;
      case 'heading2':
        formattedText = `## ${selectedText}`;
        break;
      case 'list':
        formattedText = `• ${selectedText}`;
        break;
      case 'quote':
        formattedText = `> ${selectedText}`;
        break;
      case 'emoji':
        if (value) {
          onTextChange(editableText + value);
        }
        return;
      default:
        return;
    }

    const newText = editableText.replace(selectedText, formattedText);
    onTextChange(newText);
  };

  const wordCount = editableText.split(/\s+/).filter(w => w).length;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={onCopy}
          className="hover:bg-primary/10 transition-all duration-300 gap-2"
        >
          {isCopied ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-500" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy
            </>
          )}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDownload}
          className="hover:bg-primary/10 transition-all duration-300 gap-2"
        >
          <Download className="w-4 h-4" />
          Download
        </Button>

        <div className="hidden md:block w-px bg-border" />

        {/* Text Formatting */}
        <div className="flex gap-1 flex-wrap">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('bold')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('italic')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('underline')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </Button>
        </div>

        <div className="hidden md:block w-px bg-border" />

        {/* Headings & Blocks */}
        <div className="flex gap-1 flex-wrap">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('heading1')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Heading 1"
          >
            <Heading1 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('heading2')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('list')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="List"
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => applyFormat('quote')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </Button>
        </div>

        <div className="hidden md:block w-px bg-border" />

        {/* Emoji Picker */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Add Emoji"
          >
            <Smile className="w-4 h-4" />
          </Button>
          {showEmojiPicker && (
            <div className="absolute top-full left-0 mt-2 bg-background border border-border rounded-lg p-4 shadow-xl z-50 w-96">
              <div className="flex gap-2 mb-4 flex-wrap">
                {Object.keys(EMOJI_SETS).map((set) => (
                  <button
                    key={set}
                    onClick={() => setSelectedEmoji(set)}
                    className={`px-3 py-1 rounded-md text-sm transition-all capitalize ${
                      selectedEmoji === set
                        ? 'bg-primary/20 text-primary font-medium'
                        : 'hover:bg-primary/10'
                    }`}
                  >
                    {set === 'smileys' && '😀'}
                    {set === 'hand' && '👋'}
                    {set === 'heart' && '❤️'}
                    {set === 'star' && '⭐'}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-9 gap-2">
                {EMOJI_SETS[selectedEmoji as keyof typeof EMOJI_SETS].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      applyFormat('emoji', emoji);
                      setShowEmojiPicker(false);
                    }}
                    className="w-10 h-10 rounded-lg hover:bg-primary/10 transition-all text-xl hover:scale-110"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="hidden md:block w-px bg-border ml-auto" />

        {/* Right Side Actions */}
        <div className="flex gap-1 flex-wrap ml-auto md:ml-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={onRecordNew}
            className="hover:bg-primary/10 transition-all duration-300 gap-2"
          >
            <Mic className="w-4 h-4" />
            <span className="hidden sm:inline">Record New</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="hover:bg-primary/10 transition-all duration-300 gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </div>

      {/* Editor Container */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Raw Text Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Edit Text</label>
          <textarea
            value={editableText}
            onChange={(e) => onTextChange(e.target.value)}
            className="w-full p-4 bg-background/50 border border-primary/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-foreground placeholder-muted-foreground leading-relaxed text-base min-h-96 font-mono text-sm"
            placeholder="Start typing... Use **text** for bold, *text* for italic, __text__ for underline"
          />
        </div>

        {/* Preview */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Preview</label>
          <div className="w-full p-4 bg-background/50 border border-primary/10 rounded-lg min-h-96 overflow-y-auto text-foreground">
            {formattedContent}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center text-sm text-muted-foreground px-2">
        <div className="flex gap-4">
          <span>Characters: {editableText.length}</span>
          <span>Words: {wordCount}</span>
        </div>
      </div>
    </div>
  );
};

export default RichTextEditor;
