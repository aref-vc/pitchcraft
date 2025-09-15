'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Bold,
  Italic,
  Underline,
  Link,
  Image,
  Type,
  Minus,
  Plus,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingToolbarProps {
  isVisible: boolean;
  position: { x: number; y: number };
  onFormat: (command: string, value?: string) => void;
  selectedText: string;
}

export function FloatingToolbar({
  isVisible,
  position,
  onFormat,
  selectedText
}: FloatingToolbarProps) {
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [fontSize, setFontSize] = useState(16);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isVisible) {
      setShowLinkInput(false);
      setLinkUrl('');
    }
  }, [isVisible]);

  const handleCommand = (command: string, value?: string) => {
    onFormat(command, value);
  };

  const handleLinkAdd = () => {
    if (linkUrl.trim()) {
      handleCommand('createLink', linkUrl);
      setShowLinkInput(false);
      setLinkUrl('');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        handleCommand('insertImage', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const adjustFontSize = (delta: number) => {
    const newSize = Math.max(8, Math.min(72, fontSize + delta));
    setFontSize(newSize);
    handleCommand('fontSize', `${newSize}px`);
  };

  const formatActions = [
    { icon: Bold, command: 'bold', tooltip: 'Bold' },
    { icon: Italic, command: 'italic', tooltip: 'Italic' },
    { icon: Underline, command: 'underline', tooltip: 'Underline' },
  ];

  const alignmentActions = [
    { icon: AlignLeft, command: 'justifyLeft', tooltip: 'Align Left' },
    { icon: AlignCenter, command: 'justifyCenter', tooltip: 'Align Center' },
    { icon: AlignRight, command: 'justifyRight', tooltip: 'Align Right' },
  ];

  const textColors = [
    '#000000', '#374151', '#6B7280', '#EF4444', '#F59E0B',
    '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#FFFFFF'
  ];

  if (!isVisible) return null;

  return (
    <div
      ref={toolbarRef}
      data-floating-toolbar
      className="fixed z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-1 flex items-center gap-1 animate-in fade-in-0 zoom-in-95 duration-150"
      style={{
        left: Math.max(10, Math.min(position.x - 150, window.innerWidth - 320)),
        top: Math.max(10, position.y - 60),
      }}
    >
      {/* Text Formatting */}
      <div className="flex items-center gap-1">
        {formatActions.map(({ icon: Icon, command, tooltip }) => (
          <Button
            key={command}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => handleCommand(command)}
            title={tooltip}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Font Size Controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => adjustFontSize(-2)}
          title="Decrease font size"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="text-xs font-medium px-2 min-w-[3ch] text-center">
          {fontSize}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={() => adjustFontSize(2)}
          title="Increase font size"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Text Color */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            title="Text color"
          >
            <Palette className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-2">
          <div className="grid grid-cols-5 gap-1">
            {textColors.map((color) => (
              <button
                key={color}
                className={cn(
                  "w-8 h-8 rounded border-2 border-transparent hover:border-gray-300 transition-colors",
                  color === '#FFFFFF' && "border-gray-200"
                )}
                style={{ backgroundColor: color }}
                onClick={() => handleCommand('foreColor', color)}
                title={color}
              />
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <Separator orientation="vertical" className="h-6" />

      {/* Alignment */}
      <div className="flex items-center gap-1">
        {alignmentActions.map(({ icon: Icon, command, tooltip }) => (
          <Button
            key={command}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => handleCommand(command)}
            title={tooltip}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Link */}
      <Popover open={showLinkInput} onOpenChange={setShowLinkInput}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            title="Add link"
          >
            <Link className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Add Link</h4>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">
                Selected text: "{selectedText.slice(0, 30)}{selectedText.length > 30 ? '...' : ''}"
              </div>
              <Input
                placeholder="Enter URL (https://...)"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleLinkAdd();
                  }
                }}
                autoFocus
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleLinkAdd}
                  disabled={!linkUrl.trim()}
                >
                  Add Link
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowLinkInput(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Image Upload */}
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => fileInputRef.current?.click()}
        title="Upload image"
      >
        <Image className="h-4 w-4" />
      </Button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  );
}