import React from "react";
import { certifications } from "../portfolio";

const Certifications = () => {
  return (
    <section id="certifications" className="portfolio-section">
      <p className="section-label">06. Certifications</p>
      <h2 className="section-heading">Licenses &amp; Certifications</h2>

      {certifications.map((cert, i) => (
        <a
          className="cert-card"
          key={i}
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${cert.name}, issued by ${cert.issuer}. View credential`}
        >
          {cert.badge && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cert-badge" src={cert.badge} alt={`${cert.name} badge`} />
          )}
          <div className="cert-body">
            <h3 className="cert-name">{cert.name}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <p className="cert-meta">
              Issued {cert.issued}
              {cert.expires ? ` · Expires ${cert.expires}` : ""}
              {cert.credentialId ? ` · Credential ID ${cert.credentialId}` : ""}
            </p>
            <span className="cert-link">
              View credential <i className="fa fa-external-link" />
            </span>
          </div>
        </a>
      ))}
    </section>
  );
};

export default Certifications;
