import React, { useState } from 'react';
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
  Type,
  Palette,
  Mic,
  Share2,
} from 'lucide-react';

interface FormattingToolbarProps {
  onCopy: () => void;
  onDownload: () => void;
  onRecordNew: () => void;
  onFormat: (format: string, value?: string) => void;
  isCopied: boolean;
  editableText: string;
}

const EMOJI_SETS = {
  smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗'],
  hand: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🫰', '🤟', '🤘', '🤙', '👍', '👎', '👊', '✊'],
  heart: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟'],
  star: ['⭐', '🌟', '✨', '⚡', '💫', '🔥', '💥', '👑', '💎', '🎯', '🎊', '🎉', '🏆', '🎁', '🎈', '🎀'],
};

const FormattingToolbar: React.FC<FormattingToolbarProps> = ({
  onCopy,
  onDownload,
  onRecordNew,
  onFormat,
  isCopied,
  editableText,
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string>('smileys');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#6366f1'];

  const handleEmoji = (emoji: string) => {
    onFormat('emoji', emoji);
    setShowEmojiPicker(false);
  };

  const handleColor = (color: string) => {
    setSelectedColor(color);
    onFormat('color', color);
  };

  const wordCount = editableText.split(/\s+/).filter(w => w).length;

  return (
    <div className="space-y-4 mb-6">
      {/* Top Toolbar - Copy, Download, Record New */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={onCopy}
          className="hover:bg-primary/10 transition-all duration-300 gap-2"
        >
          {isCopied ? (
            <>
              <span className="text-green-500">✓</span>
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
            onClick={() => onFormat('bold')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFormat('italic')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFormat('underline')}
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
            onClick={() => onFormat('heading1')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Heading 1"
          >
            <Heading1 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFormat('heading2')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Heading 2"
          >
            <Heading2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFormat('list')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="List"
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFormat('quote')}
            className="hover:bg-primary/10 transition-all duration-300"
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </Button>
        </div>

        <div className="hidden md:block w-px bg-border" />

        {/* Colors & Emojis */}
        <div className="flex gap-1 flex-wrap relative">
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="hover:bg-primary/10 transition-all duration-300 gap-2"
              title="Text Color"
            >
              <Palette className="w-4 h-4" />
              <span
                className="w-3 h-3 rounded-full border border-current"
                style={{ backgroundColor: selectedColor }}
              />
            </Button>
            {showColorPicker && (
              <div className="absolute top-full left-0 mt-2 bg-background border border-border rounded-lg p-3 shadow-xl z-50">
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleColor(color)}
                      className="w-8 h-8 rounded-lg border-2 transition-all hover:scale-110"
                      style={{
                        backgroundColor: color,
                        borderColor: selectedColor === color ? '#fff' : 'transparent',
                      }}
                      title="Color"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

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
                      onClick={() => handleEmoji(emoji)}
                      className="w-10 h-10 rounded-lg hover:bg-primary/10 transition-all text-xl hover:scale-110"
                      title="Emoji"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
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

      {/* Stats Row */}
      <div className="flex justify-between items-center text-sm text-muted-foreground px-2">
        <div className="flex gap-4">
          <span>Characters: {editableText.length}</span>
          <span>Words: {wordCount}</span>
        </div>
      </div>
    </div>
  );
};

export default FormattingToolbar;
