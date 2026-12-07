import { ArrowUpRight } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CategoryOverview, EquipmentCategory, EquipmentItem, Lang } from '../types';

interface CatalogSectionProps {
  lang: Lang;
  t: Translations;
  categories: CategoryOverview[];
  catalog: EquipmentItem[];
  onSelectCategory: (categoryId: EquipmentCategory) => void;
}

export function CatalogSection({
  lang,
  t,
  categories,
  catalog,
  onSelectCategory,
}: CatalogSectionProps) {
  return (
    <section id="catalog" className="section-band alt">
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="mono-kicker">{t.catalog.sectionCode}</span>
            <h2 className="section-heading">{t.catalog.title}</h2>
          </div>
          <p className="section-desc">{t.catalog.subtitle}</p>
        </div>

        <div className="gear-grid category-grid-two">
          {categories.map((cat) => {
            const versionCount = catalog.filter((item) => item.category === cat.id).length;
            return (
              <article key={cat.id} className="gear-card clean-card">
                <button
                  type="button"
                  className="gear-card-trigger"
                  onClick={() => onSelectCategory(cat.id)}
                  aria-label={`${cat.name[lang]} — ${t.catalog.exploreCategoryHint}`}
                  data-testid={`category-card-${cat.id}`}
                >
                  <div className="gear-media">
                    <img src={cat.image} alt={cat.name[lang]} loading="lazy" />
                    <span className="gear-hover-pill">
                      <span>{t.catalog.exploreCategoryHint.replace(' →', '')}</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <div className="gear-body clean-body">
                    <div className="gear-meta">
                      <span className="mono-kicker" style={{ fontSize: '0.72rem' }}>
                        {t.catalog.versionsCountLabel(versionCount)}
                      </span>
                    </div>

                    <h3 className="gear-title" style={{ fontSize: '1.25rem' }}>
                      {cat.name[lang]}
                    </h3>
                    <p className="gear-tagline" style={{ marginBottom: 0 }}>
                      {cat.tagline[lang]}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
