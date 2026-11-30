import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG, type PolicyPageData } from '../config';
import { ArrowIcon } from './Icons';

interface PolicyPageProps {
  page: PolicyPageData;
}

/**
 * Renders plain policy copy while safely supporting inline `[label](url)` links.
 */
function renderInlineText(text: string): React.ReactNode {
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [, label, href] = match;
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={`${match.index}-${href}`} to={href}>
          {label}
        </Link>
      );
    } else {
      nodes.push(
        <a
          key={`${match.index}-${href}`}
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex === 0) {
    return text;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ page }) => {
  useEffect(() => {
    const cleanTitle = (page.documentTitle ?? page.title).replace(/\.$/, '');
    document.title = `${cleanTitle} | ${SITE_CONFIG.brand.name}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', page.intro);
    }
    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (ogImageMeta) {
      ogImageMeta.setAttribute(
        'content',
        page.ogImage ?? '/covers/twirl-and-spoon.webp'
      );
    }
  }, [page]);

  return (
    <>
      <span className="eyebrow">{page.eyebrow}</span>
      <h1>{page.title}</h1>
      <p>{renderInlineText(page.intro)}</p>

      {page.sections.map((section, sectionIndex) => (
        <React.Fragment key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{renderInlineText(section.body)}</p>
          {sectionIndex === 0 && page.recipes && page.recipes.length > 0 ? (
            <div className="recipe-notebook stitch ruled">
              <ol className="recipe-list">
                {page.recipes.map((recipeName, idx) => (
                  <li key={recipeName}>
                    <span className="recipe-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{recipeName}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </React.Fragment>
      ))}

      {page.cta ? (
        <Link to={page.cta.href} className="btn">
          <span>{page.cta.label}</span>
          <ArrowIcon />
        </Link>
      ) : null}
    </>
  );
};
