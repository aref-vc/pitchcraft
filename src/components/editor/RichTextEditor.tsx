'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { FloatingToolbar } from './FloatingToolbar';
import { cn } from '@/lib/utils';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Enter text...",
  className,
  minHeight = "min-h-[200px]"
}: RichTextEditorProps) {
  const [showToolbar, setShowToolbar] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);
  const selectionRef = useRef<Selection | null>(null);

  // Handle text selection
  const handleSelection = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || !editorRef.current) return;

    const text = selection.toString().trim();

    if (text && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      // Check if selection is within our editor
      const editorRect = editorRef.current.getBoundingClientRect();
      if (
        rect.left >= editorRect.left &&
        rect.right <= editorRect.right &&
        rect.top >= editorRect.top &&
        rect.bottom <= editorRect.bottom
      ) {
        setSelectedText(text);
        setToolbarPosition({
          x: rect.left + rect.width / 2,
          y: rect.top
        });
        setShowToolbar(true);

        // Store a cloned range instead of the selection
        try {
          const clonedRange = range.cloneRange();
          // Create a new selection object to store
          const mockSelection = {
            rangeCount: 1,
            getRangeAt: () => clonedRange
          };
          selectionRef.current = mockSelection as Selection;
        } catch (error) {
          console.warn('Could not clone range:', error);
          selectionRef.current = null;
        }
      }
    } else {
      setShowToolbar(false);
      setSelectedText('');
      selectionRef.current = null;
    }
  }, []);

  // Handle formatting commands
  const handleFormat = useCallback((command: string, value?: string) => {
    if (!editorRef.current) return;

    // Focus the editor first
    editorRef.current.focus();

    // Restore selection if it exists and is valid
    if (selectionRef.current) {
      try {
        const selection = window.getSelection();
        if (selection && selectionRef.current.rangeCount > 0) {
          selection.removeAllRanges();
          const range = selectionRef.current.getRangeAt(0);
          // Validate the range is still valid
          if (range && range.startContainer && range.endContainer) {
            selection.addRange(range);
          }
        }
      } catch (error) {
        console.warn('Could not restore selection:', error);
        // If we can't restore selection, try to select all content or fall back gracefully
      }
    }

    // Execute the formatting command
    try {
      if (command === 'createLink' && value) {
        // Ensure the URL has a protocol
        const url = value.startsWith('http') ? value : `https://${value}`;
        document.execCommand(command, false, url);
      } else if (command === 'insertImage' && value) {
        document.execCommand('insertHTML', false, `<img src="${value}" alt="Uploaded image" style="max-width: 100%; height: auto;" />`);
      } else if (command === 'fontSize' && value) {
        // Handle font size differently for better browser support
        document.execCommand('styleWithCSS', false, 'true');
        document.execCommand('fontSize', false, '7'); // Use a dummy value first
        // Then apply actual font size via CSS
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const selectedElements = editorRef.current.querySelectorAll('font[size="7"]');
          selectedElements.forEach(el => {
            el.removeAttribute('size');
            (el as HTMLElement).style.fontSize = value;
          });
        }
      } else {
        document.execCommand(command, false, value);
      }

      // Update the content
      setTimeout(() => {
        if (editorRef.current) {
          onChange(editorRef.current.innerHTML);
        }
      }, 10);

      // Hide toolbar after formatting
      setTimeout(() => {
        setShowToolbar(false);
        setSelectedText('');
        selectionRef.current = null;
      }, 100);
    } catch (error) {
      console.warn('Formatting command failed:', command, error);
      // Hide toolbar on error
      setShowToolbar(false);
      setSelectedText('');
      selectionRef.current = null;
    }
  }, [onChange]);

  // Handle input changes
  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  // Handle clicks outside to hide toolbar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        editorRef.current &&
        !editorRef.current.contains(event.target as Node) &&
        !(event.target as Element)?.closest('[data-floating-toolbar]')
      ) {
        setShowToolbar(false);
        setSelectedText('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Set initial content
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  return (
    <div className="relative">
      <div
        ref={editorRef}
        className={cn(
          "w-full p-3 border border-input bg-background rounded-md",
          "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
          "prose prose-sm max-w-none",
          minHeight,
          className
        )}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onMouseUp={handleSelection}
        onKeyUp={handleSelection}
        data-placeholder={placeholder}
        style={{
          whiteSpace: 'pre-wrap',
        }}
      />

      {/* Placeholder styling */}
      <style jsx>{`
        [contenteditable][data-placeholder]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }

        [contenteditable] {
          outline: none;
        }

        [contenteditable] img {
          max-width: 100%;
          height: auto;
          border-radius: 4px;
          margin: 8px 0;
        }

        [contenteditable] a {
          color: #3b82f6;
          text-decoration: underline;
        }

        [contenteditable] a:hover {
          text-decoration: none;
        }
      `}</style>

      <FloatingToolbar
        isVisible={showToolbar}
        position={toolbarPosition}
        onFormat={handleFormat}
        selectedText={selectedText}
      />
    </div>
  );
}