declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackScrollDepth(
  milestone: number,
  pageSlug: string,
  contentType: string,
): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'scroll_depth', {
      event_category: 'engagement',
      event_label: pageSlug,
      value: milestone,
      content_type: contentType,
    })
  } catch {
    // never throw from analytics
  }
}

export function trackAffiliateClick(
  program: string,
  href: string,
  label: string,
): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'affiliate_click', {
      event_category: 'affiliate',
      event_label: label,
      affiliate_program: program,
      outbound_url: href,
    })
  } catch {
    // never throw from analytics
  }
}

export function trackNewsletterSignup(source: string): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'newsletter_signup', {
      event_category: 'engagement',
      event_label: source,
    })
  } catch {
    // never throw from analytics
  }
}

export function trackPromptCopy(promptTitle: string, pageSlug: string): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return

    window.gtag('event', 'prompt_copy', {
      event_category: 'engagement',
      event_label: promptTitle,
      page_slug: pageSlug,
    })
  } catch {
    // never throw from analytics
  }
}

export function trackSurveyComplete(survey: string): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'survey_complete', { event_category: 'engagement', event_label: survey })
  } catch {
    // never throw from analytics
  }
}

export function trackDownload(file: string): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return
    window.gtag('event', 'file_download', { event_category: 'engagement', event_label: file })
  } catch {
    // never throw from analytics
  }
}

/** Cuestionario de /recomiendame: cuántos lo empiezan y cuántos lo terminan. */
export function trackRecommender(step: 'start' | 'complete', choice: string): void {
  try {
    if (typeof window === 'undefined') return
    if (typeof window.gtag !== 'function') return
    window.gtag('event', `recommender_${step}`, { event_category: 'engagement', event_label: choice })
  } catch {
    // never throw from analytics
  }
}
