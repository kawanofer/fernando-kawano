'use client';

import React, { useCallback, useEffect, useState } from 'react';

import Image from 'next/image';

import useEmblaCarousel from 'embla-carousel-react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import { Section } from '@/components/UI/Section';
import SectionTitle from '@/components/UI/SectionTitle';

import { testimonialsData } from '@/libs/testimonials';
import { useTranslation } from '@/libs/translations';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase())
    .join('');
}

export default function Testimonials() {
  const { t } = useTranslation();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <Section id="testimonials" className="bg-background-2">
      <SectionTitle title={t('testimonials.title')} />
      <p className="text-secondary -mt-6 mb-10 max-w-2xl text-lg">
        {t('testimonials.subtitle')}
      </p>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-6 flex touch-pan-y select-none">
            {testimonialsData.map(testimonial => (
              <div
                key={testimonial.id}
                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
              >
                <figure className="border-border bg-card flex h-full flex-col rounded-xl border p-6">
                  <figcaption className="mb-5 flex items-center gap-3">
                    {testimonial.avatar ? (
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <span className="bg-tertiary/20 text-tertiary flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                        {getInitials(testimonial.name)}
                      </span>
                    )}

                    <div>
                      <p className="text-text text-sm font-semibold">
                        {testimonial.name}
                      </p>
                      <p className="text-secondary text-xs">
                        {testimonial.title}
                      </p>
                    </div>
                  </figcaption>

                  <blockquote className="text-secondary flex-1 text-sm leading-relaxed">
                    &ldquo;{t(testimonial.quoteKey)}&rdquo;
                  </blockquote>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <button
          className="hover:bg-tertiary absolute top-1/2 -left-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-gray-600 shadow-md hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 md:-left-4"
          disabled={!canScrollPrev}
          onClick={scrollPrev}
          type="button"
          aria-label={t('testimonials.previous')}
        >
          <FaChevronLeft className="h-4 w-4 sm:h-3 sm:w-3" />
          <span className="sr-only">{t('testimonials.previous')}</span>
        </button>

        <button
          className="hover:bg-tertiary absolute top-1/2 -right-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-gray-600 shadow-md hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 md:-right-4"
          disabled={!canScrollNext}
          onClick={scrollNext}
          type="button"
          aria-label={t('testimonials.next')}
        >
          <FaChevronRight className="h-4 w-4 sm:h-3 sm:w-3" />
          <span className="sr-only">{t('testimonials.next')}</span>
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {testimonialsData.map((testimonial, index) => (
          <button
            key={testimonial.id}
            style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
            className={`rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none ${
              index === selectedIndex
                ? 'scale-110 bg-blue-500'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            onClick={() => emblaApi?.scrollTo(index)}
            type="button"
            aria-label={`${t('testimonials.goto')} ${index + 1}`}
          >
            <span className="sr-only">
              {t('testimonials.goto')} {index + 1}
            </span>
          </button>
        ))}
      </div>
    </Section>
  );
}
