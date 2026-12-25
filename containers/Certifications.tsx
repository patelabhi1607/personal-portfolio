import React from "react";
import { certifications } from "../portfolio";
import { CertificationType } from "../types/sections";

const CertBody = ({ cert }: { cert: CertificationType }) => (
  <>
    {cert.badge ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="cert-badge" src={cert.badge} alt={`${cert.name} badge`} />
    ) : (
      <span className="cert-badge-placeholder" aria-hidden="true">
        <i className="fa fa-certificate" />
      </span>
    )}
    <div className="cert-body">
      <h3 className="cert-name">{cert.name}</h3>
      <p className="cert-issuer">{cert.issuer}</p>
      <p className="cert-meta">
        Issued {cert.issued}
        {cert.expires ? ` · Expires ${cert.expires}` : ""}
        {cert.credentialId ? ` · Credential ID ${cert.credentialId}` : ""}
      </p>
      {cert.credentialUrl && (
        <span className="cert-link">
          View credential <i className="fa fa-external-link" />
        </span>
      )}
      {cert.skills && (
        <ul className="cert-skills" aria-label="Skills">
          {cert.skills.map((sk) => (
            <li key={sk} className="cert-skill">{sk}</li>
          ))}
        </ul>
      )}
      {cert.courses && (
        <div className="cert-courses">
          {cert.courses.map((c) => (
            <a
              key={c.url}
              className="cert-course"
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.name} <i className="fa fa-external-link" />
            </a>
          ))}
        </div>
      )}
    </div>
  </>
);

const Certifications = () => {
  return (
    <section id="certifications" className="portfolio-section">
      <p className="section-label">06. Certifications</p>
      <h2 className="section-heading">Licenses &amp; Certifications</h2>

      {certifications.map((cert, i) =>
        cert.credentialUrl ? (
          <a
            className="cert-card"
            key={i}
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${cert.name}, issued by ${cert.issuer}. View credential`}
          >
            <CertBody cert={cert} />
          </a>
        ) : (
          <div className="cert-card" key={i}>
            <CertBody cert={cert} />
          </div>
        )
      )}
    </section>
  );
};

export default Certifications;
