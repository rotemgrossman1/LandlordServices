import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import { getContent } from "@/content";
import { telHref, whatsappHref } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

// Landing page for Oren, our realtor (/oren, /en/oren). Hidden: listed in `hiddenRoutes`
// (lib/routes.ts), so it's not in the sitemap, llms.txt or any menu, and nothing on the site links
// here. It links out to the rest of the site through the shared header and footer.
// Text and photos: `oren` in content/site.ts and content/site.en.ts.
// Order: about the company, Oren's intro, a project we did together (with photos), then Oren's contact buttons.

export async function generateMetadata(): Promise<Metadata> {
  const { oren } = await getContent();
  const metadata = await buildMetadata({ ...oren.meta, h1: oren.h1, intro: "" }, "/oren");
  // Not meant to be found: keep it out of search results
  return { ...metadata, robots: { index: false, follow: true } };
}

export default async function OrenPage() {
  const { images, oren } = await getContent();
  const { company, project } = oren;
  return (
    <>
      {company.title && (
        // The home page's hero photo behind it, under the shared navy tint (.photo-section)
        <section
          className={`section section-dark ${images.hero ? "photo-section" : ""}`}
          aria-labelledby="company-title"
        >
          {images.hero && (
            <Image src={images.hero} alt="" fill priority sizes="100vw" className="photo-section-bg" />
          )}
          <div className="container prose">
            <h2 id="company-title">{company.title}</h2>
            {company.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="oren-title">
        <div className={`container ${styles.layout}`}>
          <Image
            src={oren.photo}
            alt={oren.photoAlt}
            width={554}
            height={601}
            sizes="(min-width: 900px) 360px, 80vw"
            className={styles.photo}
          />
          <div className="prose">
            <h1 id="oren-title" className={styles.title}>
              {oren.h1}
            </h1>
            <p className={styles.role}>{oren.role}</p>
            {oren.paragraphs.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {project.title && (
        <section className="section section-alt" aria-labelledby="project-title">
          <div className="container">
            <div className="prose">
              {project.eyebrow && <p className="eyebrow">{project.eyebrow}</p>}
              <h2 id="project-title">{project.title}</h2>
              <p className={styles.role}>{project.subtitle}</p>
              {project.paragraphs.map((p) => (
                <p key={p} className={styles.text}>
                  {p}
                </p>
              ))}
              {project.result && <p className={styles.result}>{project.result}</p>}
              {project.closing && <p className={styles.text}>{project.closing}</p>}
            </div>

            {project.photos.length > 0 && (
              <ul className={styles.gallery}>
                {project.photos.map((photo) => (
                  <li key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={2000}
                      height={1333}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className={styles.galleryPhoto}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* data-no-site-contact: hides the company's sticky call bar and floating WhatsApp here,
          so the only contact buttons on this page are Oren's */}
      <section className="section" aria-labelledby="contact-title" data-no-site-contact>
        <div className="container prose">
          <h2 id="contact-title" className={styles.closingTitle}>
            {oren.closingTitle}
          </h2>
          <p className="lead">{oren.closingText}</p>
          <div className="btn-row">
            {oren.phone && (
              <a
                href={whatsappHref(oren.phone, oren.whatsappText)}
                className="btn btn-whatsapp"
                rel="noopener"
                target="_blank"
              >
                <Icon name="whatsapp" size={20} />
                {oren.whatsappLabel}
              </a>
            )}
            {oren.phone && (
              <a href={telHref(oren.phone)} className="btn btn-outline">
                <Icon name="phone" size={20} />
                {oren.callLabel} <span className="ltr">{oren.phone}</span>
              </a>
            )}
            {oren.email && (
              <a href={`mailto:${oren.email}`} className="btn btn-outline">
                <Icon name="mail" size={20} />
                {oren.emailLabel}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
