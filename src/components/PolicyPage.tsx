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
  }, [page]);

  return (
    <>
      <span className="eyebrow">{page.eyebrow}</span>
      <h1>{page.title}</h1>
      <p>{renderInlineText(page.intro)}</p>

      {page.sections.map((section) => (
        <React.Fragment key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{renderInlineText(section.body)}</p>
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
