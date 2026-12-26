import React from 'react';

import { cn } from '@/libs/utils';

type TitleProps = {
  title: string;
  className?: string;
  as?: 'h1' | 'h2';
};

export default function SectionTitle({
  title,
  className,
  as: Tag = 'h2',
}: Readonly<TitleProps>) {
  return (
    <Tag className={cn('relative pb-8 text-4xl font-bold', className)}>
      {title}
    </Tag>
  );
}
