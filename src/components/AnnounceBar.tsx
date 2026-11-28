import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

export const AnnounceBar: React.FC = () => {
  const { lead, detailsLabel, detailsHref, linkLabel, linkHref } =
    SITE_CONFIG.announcement;
  const target = linkHref.startsWith('#') ? `/${linkHref}` : linkHref;

  return (
    <div className="announce-bar">
      <span>
        {lead}
        <Link to={detailsHref} className="link announce-link">
          {detailsLabel}
        </Link>
      </span>
      <Link to={target} className="link announce-link">
        {linkLabel}
      </Link>
    </div>
  );
};
