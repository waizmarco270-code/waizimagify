import React from 'react';

export const PhotoIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

export const UploadIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

export const Wand2Icon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.71 0L11.58 9.42a2.43 2.43 0 0 1 0 3.43l-6.83 6.83a1.21 1.21 0 0 0 0 1.71l1.28 1.28a1.2 1.2 0 0 0 1.7 0l11.92-11.92a1.2 1.2 0 0 0 0-1.7Z" />
    <path d="m14 7 3 3" />
    <path d="M5 6v4" />
    <path d="M19 14v4" />
    <path d="M10 2v2" />
    <path d="M7 8H3" />
    <path d="M21 16h-4" />
    <path d="M11 3H9" />
  </svg>
);

export const UndoIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </svg>
);

export const RedoIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 0 9 9 9 9 0 0 0 6-2.3L21 13" />
  </svg>
);

export const RotateCcwIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 2v6h6" />
    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L3 12" />
  </svg>
);

export const Trash2Icon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

export const DownloadIcon: React.FC<{ className?: string }> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = (props) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9L12 21l1.9-5.8 5.8-1.9-5.8-1.9L12 3z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );

export const SlidersHorizontalIcon: React.FC<{ className?: string }> = (props) => (
<svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
>
    <line x1="21" x2="14" y1="4" y2="4" />
    <line x1="10" x2="3" y1="4" y2="4" />
    <line x1="21" x2="12" y1="12" y2="12" />
    <line x1="8" x2="3" y1="12" y2="12" />
    <line x1="21" x2="16" y1="20" y2="20" />
    <line x1="12" x2="3" y1="20" y2="20" />
    <line x1="14" x2="14" y1="2" y2="6" />
    <line x1="8" x2="8" y1="10" y2="14" />
    <line x1="16" x2="16" y1="18" y2="22" />
</svg>
);

export const CpuChipIcon: React.FC<{ className?: string }> = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path fillRule="evenodd" d="M7.5 5.25a.75.75 0 01.75-.75h8.5a.75.75 0 01.75.75v8.5a.75.75 0 01-.75-.75h-8.5a.75.75 0 01-.75-.75v-8.5zm.75 1.5v5.5h5.5v-5.5h-5.5z" clipRule="evenodd" />
        <path d="M3 3.75A1.75 1.75 0 014.75 2h14.5A1.75 1.75 0 0121 3.75v14.5A1.75 1.75 0 0119.25 20H4.75A1.75 1.75 0 013 18.25V3.75zM4.75 3.5c-.138 0-.25.112-.25.25v14.5c0 .138.112.25.25.25h14.5c.138 0 .25-.112.25-.25V3.75c0-.138-.112-.25-.25-.25H4.75z" />
    </svg>
);

export const PaintBrushIcon: React.FC<{ className?: string }> = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path d="M10.25 5.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
        <path fillRule="evenodd" d="M8.256 3.03a.75.75 0 01.698.863A7.51 7.51 0 009 5.25a.75.75 0 01-1.5 0c0-.528-.052-1.043-.15-1.533a.75.75 0 01.906-.687zM9.54 12.032c.313.313.313.82 0 1.132l-3.25 3.25a.75.75 0 000 1.06l.5.5a.75.75 0 001.06 0l3.25-3.25a.75.75 0 000-1.06l-.172-.172a.75.75 0 010-1.061l2.09-2.09a.75.75 0 011.061 0l2.09 2.09a.75.75 0 010 1.061l-2.727 2.727a.75.75 0 000 1.061l.5.5a.75.75 0 001.06 0l2.728-2.727a.75.75 0 011.06 0l2.09 2.09a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 000 1.06l.5.5a.75.75 0 001.06 0l3.25-3.25a.75.75 0 011.06 0l-1.03 1.03c-1.22 1.22-3.196 1.22-4.416 0l-3.25-3.25a.75.75 0 01-1.06 0l-2.09 2.09a.75.75 0 01-1.06 0l-2.09-2.09a.75.75 0 010-1.06L10.02 12.5l-3.25-3.25a.75.75 0 00-1.06 0l-.5.5a.75.75 0 000 1.06l3.25 3.25a.75.75 0 001.06 0l.081-.08Z" clipRule="evenodd" />
        <path d="M12 2.25a.75.75 0 01.75.75v.51a8.995 8.995 0 014.232 5.035l.968-.968a.75.75 0 111.06 1.06l-.967.968a9.002 9.002 0 01.353 7.643.75.75 0 01-1.423-.498 7.502 7.502 0 00-.294-6.368l-2.09 2.09a.75.75 0 01-1.06 0l-2.09-2.09a.75.75 0 010-1.06l2.09-2.09a7.5 7.5 0 00-3.92-3.92l-2.09 2.09a.75.75 0 01-1.06 0l-2.09-2.09a.75.75 0 010-1.06l2.09-2.09a7.495 7.495 0 00-3.08-1.5H5.25a.75.75 0 010-1.5h.51a8.995 8.995 0 016.24-2.5z" />
    </svg>
);

export const RocketLaunchIcon: React.FC<{ className?: string }> = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path fillRule="evenodd" d="M4.5 2.25a.75.75 0 000 1.5c.34 0 .681.02 1.02.059-1.21.34-2.187.925-2.187 1.691 0 .591.564 1.12 1.48 1.48-.039.339-.059.68-.059 1.02 0 .75.75.75 0 1.5 0 .34.02.681.059 1.02-1.21.34-2.187.925-2.187 1.691 0 .591.564 1.12 1.48 1.48-.039.339-.059.68-.059 1.02 0 .75.75.75 0 1.5c.34 0 .681-.02 1.02-.059 1.21-.34 2.187-.925 2.187-1.691 0-.591-.564-1.12-1.48-1.48.039-.339.059-.68.059-1.02 0-.75-.75-.75 0-1.5 0-.34-.02-.681-.059-1.02 1.21-.34 2.187-.925 2.187-1.691 0-.591-.564-1.12-1.48-1.48.039-.339.059-.68.059-1.02 0-.75-.75-.75 0-1.5A.75.75 0 004.5 2.25z" clipRule="evenodd" />
        <path d="M10.743 2.265a.75.75 0 01.066.015h.016a.75.75 0 01.056.035c3.286.99 6.273 2.768 8.632 5.027a.75.75 0 01-1.056 1.065c-2.132-2.03-4.846-3.666-7.818-4.512V4.5a.75.75 0 01-1.5 0v-.742a.75.75 0 01.109-.368z" />
        <path fillRule="evenodd" d="M12 12.75a.75.75 0 010 1.5h-2.25a.75.75 0 010-1.5H12z" clipRule="evenodd" />
        <path d="M14.28 15.655a.75.75 0 01.066.015h.016a.75.75 0 01.056.035c3.286.99 6.273 2.768 8.632 5.027a.75.75 0 01-1.056 1.065c-2.132-2.03-4.846-3.666-7.818-4.512V18a.75.75 0 01-1.5 0v-.742a.75.75 0 01.109-.368z" />
        <path fillRule="evenodd" d="M11.25 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V18.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
);

export const ShieldOffIcon: React.FC<{ className?: string }> = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M19.69 14a6.9 6.9 0 0 0 .31-2V5l-8-3-8 3v7c0 6 8 10 8 10a6.9 6.9 0 0 0 5-2.24" />
        <line x1="1" x2="23" y1="1" y2="23" />
    </svg>
);