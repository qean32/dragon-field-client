import * as React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/func';
import { Title } from '../../ui/title';
import { HiddenButton } from '../../ui/form';

interface Props {
    title?: string;
    description?: string;
    className?: string;
    collapsedHeight?: number;
}

export const Description = ({
    title = 'Описание',
    description,
    className,
    collapsedHeight = 140,
}: Props) => {
    const [expanded, setExpanded] = React.useState(false);
    const [needsToggle, setNeedsToggle] = React.useState(false);
    const [fullHeight, setFullHeight] = React.useState(0);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const titleId = React.useId();
    const contentId = React.useId();

    React.useEffect(() => {
        const el = contentRef.current;
        if (!el) return;

        const measure = () => {
            const h = el.scrollHeight;
            setFullHeight(h);
            setNeedsToggle(h > collapsedHeight + 40);
        };

        measure();

        const ro = new ResizeObserver(measure);
        ro.observe(el);

        return () => ro.disconnect();
    }, [description, collapsedHeight]);

    // Сброс при смене контента
    React.useEffect(() => {
        setExpanded(false);
    }, [description]);

    if (!description) return null;

    const maxHeight = expanded ? fullHeight || 1000 : collapsedHeight;

    return (
        <section aria-labelledby={titleId} className={className}>
            <Title id={titleId} className="mb-3 font-bold text-white" as="h2" size="sm">
                {title}
            </Title>

            <div className="relative">
                <div
                    id={contentId}
                    ref={contentRef}
                    className={cn(
                        'prose prose-invert max-w-none rounded-lg bg-dark-primary px-4 py-2 text-[15px] leading-relaxed text-smoke-dark',
                        'border-2 border-dark outline-1 outline-dark-primary',
                        '[&_a]:text-magic-light [&_a]:underline',
                        '[&_code]:rounded [&_code]:bg-dark-card [&_code]:px-1',
                        '[&_h1]:text-xl [&_h2]:text-lg [&_h3]:text-base',
                        '[&_li]:my-0.5 [&_p]:my-2',
                        '[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-dark-card [&_pre]:p-3',
                        '[&_strong]:text-white',
                        '[&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5',
                        'overflow-hidden transition-[max-height] duration-500 ease-in-out',
                    )}
                    style={{ maxHeight: `${maxHeight}px` }}
                >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {description}
                    </ReactMarkdown>
                </div>

                {needsToggle && !expanded && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-dark to-transparent"
                    />
                )}
            </div>

            {needsToggle && (
                <HiddenButton
                    className="pt-2"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    aria-controls={contentId}
                >
                    {expanded ? 'Свернуть' : 'Читать полностью'}
                </HiddenButton>
            )}
        </section>
    );
};
