import { useEffect, useState } from 'react';
import { MenuLink, TextButton, ToggleButton } from './components/ui';

const facialTreatmentImage = new URL('./assets/facial-treatment.jpg', import.meta.url).href;
const heroBotanicalPortraitImage = new URL('./assets/hero-botanical-portrait.png', import.meta.url).href;
const spaMaskImage = new URL('./assets/spa-mask.jpg', import.meta.url).href;
const skincareProductImage = new URL('./assets/skincare-product.jpg', import.meta.url).href;
const clinicFacialImage = new URL('./assets/clinic-facial.jpg', import.meta.url).href;
const deviceCareImage = new URL('./assets/device-care.jpg', import.meta.url).href;
const aestheticianCareImage = new URL('./assets/aesthetician-care.jpg', import.meta.url).href;

type Language = 'en' | 'ja';
type Theme = 'light' | 'dark';

const languageStorageKey = 'verdant-beauty-commerce-language';
const themeStorageKey = 'verdant-beauty-commerce-theme';

function getPreviewParam(keys: string[]) {
  if (typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);

  for (const key of keys) {
    const value = params.get(key);

    if (value) {
      return value;
    }
  }

  return null;
}

function getInitialLanguage(): Language {
  const requested = getPreviewParam(['locale', 'lang', 'language', 'melius_locale']);

  if (requested === 'en' || requested === 'ja') {
    return requested;
  }

  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey);

    if (storedLanguage === 'en' || storedLanguage === 'ja') {
      return storedLanguage;
    }
  } catch (error) {
    return 'en';
  }

  return 'en';
}

function getInitialTheme(): Theme {
  const requested = getPreviewParam(['theme', 'themeMode', 'colorScheme', 'melius_theme']);

  if (requested === 'light' || requested === 'dark') {
    return requested;
  }

  try {
    const storedTheme = window.localStorage.getItem(themeStorageKey);

    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }
  } catch (error) {
    return 'light';
  }

  return 'light';
}

const copy = {
  en: {
    brand: 'BELLE VERT',
    mood: 'Paradis',
    navLabel: 'Site menu',
    menu: {
      open: 'Open menu',
      close: 'Close menu',
      language: 'Language',
      theme: 'Theme',
      light: 'Light',
      dark: 'Dark',
      links: [
        { label: 'New in', href: '#products' },
        { label: 'Collections', href: '#categories' },
        { label: 'Atelier', href: '#atelier' },
        { label: 'Brands', href: '#brands' },
      ],
    },
    hero: {
      labels: ['E-commerce', 'Cosmetics', 'Beauty'],
      imageAlt: 'Close-up skincare editorial portrait',
    },
    ticker: ['New in', '35%', 'Ritual sets', '*'],
    atelier: {
      title: 'Belle Vert is a modern atelier',
      lead: 'offering pieces people love to wear,',
      firstTitle: 'Citrus veil',
      firstBody: 'fresh, radiant, uplifting',
      secondTitle: 'Earth mineral',
      secondBody: 'warm, grounded, timeless',
      closingLeft: 'best style for',
      closingRight: 'and live with.',
      firstAlt: 'Soft skincare treatment detail',
      secondAlt: 'Minimal cosmetic bottle detail',
    },
    categories: [
      {
        id: 'skin-care',
        title: 'Skin care',
        body: 'Smooth body',
        cta: 'Explore',
        image: aestheticianCareImage,
        inset: spaMaskImage,
        alt: 'Skin care treatment in a bright studio',
      },
      {
        id: 'cosmetics',
        title: 'Cosmetics',
        body: 'Stay beautiful',
        cta: 'Explore',
        image: skincareProductImage,
        inset: clinicFacialImage,
        alt: 'Cosmetic product ritual detail',
      },
      {
        id: 'face-health',
        title: 'Face health',
        body: 'Close-up glow',
        cta: 'Explore',
        image: deviceCareImage,
        inset: facialTreatmentImage,
        alt: 'Facial care close-up',
      },
    ],
    collage: {
      eyebrow: 'We bring brands to life through',
      title: 'Elegance',
      number: '1',
      images: [
        { id: 'collage-face', image: spaMaskImage, alt: 'Calm facial mask moment' },
        { id: 'collage-cream', image: skincareProductImage, alt: 'Cream and candle detail' },
        { id: 'collage-room', image: aestheticianCareImage, alt: 'Minimal skincare atelier room' },
        { id: 'collage-device', image: clinicFacialImage, alt: 'Close facial consultation detail' },
        { id: 'collage-treatment', image: facialTreatmentImage, alt: 'Professional beauty care detail' },
      ],
    },
    poster: {
      words: ['Curated', 'Daily life', 'For', 'The simplicity'],
      alt: 'Verdant cosmetic ritual backdrop',
    },
    products: {
      title: 'Featured products',
      items: [
        {
          id: 'botanical-oil',
          badge: '35',
          title: 'Botanical Amber Oil',
          price: '$180',
          image: skincareProductImage,
          alt: 'Amber botanical oil product',
        },
        {
          id: 'mineral-balm',
          badge: '',
          title: 'Mineral Cloud Balm',
          price: '$85',
          image: spaMaskImage,
          alt: 'Soft mineral balm texture',
        },
        {
          id: 'serene-cream',
          badge: '20',
          title: 'Serene Aesthetic Cream',
          price: '$140',
          image: clinicFacialImage,
          alt: 'Serene cream product detail',
        },
      ],
    },
    brands: {
      title: 'Brands',
      items: [
        { name: 'Aster', note: 'Luxury care', count: '12 Products' },
        { name: 'Marais', note: 'Premium beauty', count: '8 Products' },
        { name: 'Noelle', note: 'Dermatologist skincare', count: '23 Products' },
        { name: 'Kairn', note: 'Apothecary rituals', count: '34 Products' },
        { name: 'Lumaire', note: 'Beauty innovation', count: '38 Products' },
        { name: 'Velour', note: 'Professional makeup', count: '14 Products' },
      ],
    },
    footer: {
      title: 'An e-commerce platform dedicated to quality goods, refined aesthetics, and effortless purchasing.',
      addressLabel: 'Address',
      address: 'Market str. 42, CA 10028, USA',
      projectLabel: 'New projects',
      email: 'studio@verdantbelle.com',
      callLabel: 'Call us',
      phone: '+1 234 56 7890',
      policy: 'Return policy',
      terms: 'Terms of use',
    },
  },
  ja: {
    brand: 'BELLE VERT',
    mood: 'Paradis',
    navLabel: 'サイトメニュー',
    menu: {
      open: 'メニューを開く',
      close: 'メニューを閉じる',
      language: '言語',
      theme: 'テーマ',
      light: 'ライト',
      dark: 'ダーク',
      links: [
        { label: '新作', href: '#products' },
        { label: 'コレクション', href: '#categories' },
        { label: 'アトリエ', href: '#atelier' },
        { label: 'ブランド', href: '#brands' },
      ],
    },
    hero: {
      labels: ['Eコマース', 'コスメ', 'ビューティー'],
      imageAlt: 'スキンケアのエディトリアルポートレート',
    },
    ticker: ['New in', '35%', 'Ritual sets', '*'],
    atelier: {
      title: 'Belle Vert はモダンなアトリエ',
      lead: '毎日の装いに自然となじむピースを、',
      firstTitle: 'Citrus veil',
      firstBody: 'みずみずしく、明るく、軽やかに',
      secondTitle: 'Earth mineral',
      secondBody: 'あたたかく、静かで、長く寄り添う',
      closingLeft: '美しく過ごすための',
      closingRight: '日常のリチュアル。',
      firstAlt: 'やわらかなスキンケア施術のディテール',
      secondAlt: 'ミニマルなコスメボトルのディテール',
    },
    categories: [
      {
        id: 'skin-care',
        title: 'Skin care',
        body: '肌とからだをなめらかに',
        cta: 'Explore',
        image: aestheticianCareImage,
        inset: spaMaskImage,
        alt: '明るいスタジオでのスキンケア施術',
      },
      {
        id: 'cosmetics',
        title: 'Cosmetics',
        body: '自然な美しさを保つ',
        cta: 'Explore',
        image: skincareProductImage,
        inset: clinicFacialImage,
        alt: 'コスメのリチュアルディテール',
      },
      {
        id: 'face-health',
        title: 'Face health',
        body: '近くで感じる透明感',
        cta: 'Explore',
        image: deviceCareImage,
        inset: facialTreatmentImage,
        alt: 'フェイシャルケアのクローズアップ',
      },
    ],
    collage: {
      eyebrow: 'ブランドの佇まいを引き出す',
      title: 'Elegance',
      number: '1',
      images: [
        { id: 'collage-face', image: spaMaskImage, alt: '穏やかなフェイスマスクの時間' },
        { id: 'collage-cream', image: skincareProductImage, alt: 'クリームとキャンドルのディテール' },
        { id: 'collage-room', image: aestheticianCareImage, alt: 'ミニマルなスキンケアアトリエ' },
        { id: 'collage-device', image: clinicFacialImage, alt: 'フェイシャル相談のディテール' },
        { id: 'collage-treatment', image: facialTreatmentImage, alt: 'プロフェッショナルな美容ケア' },
      ],
    },
    poster: {
      words: ['Curated', 'Daily life', 'For', 'The simplicity'],
      alt: 'グリーンのコスメティックリチュアル背景',
    },
    products: {
      title: 'Featured products',
      items: [
        {
          id: 'botanical-oil',
          badge: '35',
          title: 'Botanical Amber Oil',
          price: '$180',
          image: skincareProductImage,
          alt: 'アンバー色のボタニカルオイル',
        },
        {
          id: 'mineral-balm',
          badge: '',
          title: 'Mineral Cloud Balm',
          price: '$85',
          image: spaMaskImage,
          alt: 'やわらかなミネラルバーム',
        },
        {
          id: 'serene-cream',
          badge: '20',
          title: 'Serene Aesthetic Cream',
          price: '$140',
          image: clinicFacialImage,
          alt: 'セリーンなクリームのディテール',
        },
      ],
    },
    brands: {
      title: 'Brands',
      items: [
        { name: 'Aster', note: 'Luxury care', count: '12 Products' },
        { name: 'Marais', note: 'Premium beauty', count: '8 Products' },
        { name: 'Noelle', note: 'Dermatologist skincare', count: '23 Products' },
        { name: 'Kairn', note: 'Apothecary rituals', count: '34 Products' },
        { name: 'Lumaire', note: 'Beauty innovation', count: '38 Products' },
        { name: 'Velour', note: 'Professional makeup', count: '14 Products' },
      ],
    },
    footer: {
      title: '上質なプロダクト、洗練された美意識、迷わない購入体験のためのEコマースプラットフォーム。',
      addressLabel: 'Address',
      address: 'Market str. 42, CA 10028, USA',
      projectLabel: 'New projects',
      email: 'studio@verdantbelle.com',
      callLabel: 'Call us',
      phone: '+1 234 56 7890',
      policy: 'Return policy',
      terms: 'Terms of use',
    },
  },
};

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch (error) {
      return;
    }
  }, [language]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      window.localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      return;
    }
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <main className="site-page" data-melius-ui-id="page-shell">
      <header className="mini-header" data-melius-ui-id="site-header" data-melius-ui-role="navigation">
        <a className="header-brand" href="#top" data-melius-ui-id="header-brand">
          {t.brand}
        </a>
        <TextButton aria-label={menuOpen ? t.menu.close : t.menu.open} onClick={() => setMenuOpen((value) => !value)}>
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </TextButton>
      </header>

      <div className={menuOpen ? 'menu-panel is-open' : 'menu-panel'} data-melius-ui-id="menu-panel">
        <nav aria-label={t.navLabel}>
          {t.menu.links.map((item) => (
            <MenuLink key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </MenuLink>
          ))}
        </nav>
        <div className="menu-controls" data-melius-ui-id="language-theme-controls">
          <div className="control-row" data-melius-ui-id="language-switcher">
            <span>{t.menu.language}</span>
            <div className="toggle-group">
              <ToggleButton active={language === 'en'} onClick={() => setLanguage('en')}>
                EN
              </ToggleButton>
              <ToggleButton active={language === 'ja'} onClick={() => setLanguage('ja')}>
                JP
              </ToggleButton>
            </div>
          </div>
          <div className="control-row" data-melius-ui-id="theme-switcher">
            <span>{t.menu.theme}</span>
            <div className="toggle-group">
              <ToggleButton active={theme === 'light'} onClick={() => setTheme('light')}>
                {t.menu.light}
              </ToggleButton>
              <ToggleButton active={theme === 'dark'} onClick={() => setTheme('dark')}>
                {t.menu.dark}
              </ToggleButton>
            </div>
          </div>
        </div>
      </div>

      <section id="top" className="hero-section" data-melius-ui-id="hero-section">
        <img className="hero-image" src={heroBotanicalPortraitImage} alt={t.hero.imageAlt} data-melius-ui-id="hero-image" />
        <div className="hero-shade" />
        <p className="hero-mood" data-melius-ui-id="hero-mood">
          {t.mood}
        </p>
        <div className="hero-label-row" data-melius-ui-id="hero-label-row">
          {t.hero.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <h1 className="hero-title" data-melius-ui-id="hero-title">
          {t.brand}
        </h1>
      </section>

      <section className="sale-ticker" aria-label="Campaign ticker" data-melius-ui-id="sale-ticker">
        <div className="ticker-track">
          {[...Array(5)].map((_, index) => (
            <span key={index} className="ticker-set">
              {t.ticker.map((item) => (
                <strong key={`${index}-${item}`}>{item}</strong>
              ))}
            </span>
          ))}
        </div>
      </section>

      <section id="atelier" className="atelier-section" data-melius-ui-id="atelier-section">
        <div className="atelier-heading" data-melius-ui-id="atelier-heading">
          <h2>{t.atelier.title}</h2>
          <p>{t.atelier.lead}</p>
        </div>
        <div className="atelier-images" data-melius-ui-id="atelier-image-pair">
          <figure>
            <figcaption>
              <strong>{t.atelier.firstTitle}</strong>
              <span>{t.atelier.firstBody}</span>
            </figcaption>
            <img src={facialTreatmentImage} alt={t.atelier.firstAlt} />
          </figure>
          <figure>
            <figcaption>
              <strong>{t.atelier.secondTitle}</strong>
              <span>{t.atelier.secondBody}</span>
            </figcaption>
            <img src={skincareProductImage} alt={t.atelier.secondAlt} />
          </figure>
        </div>
        <div className="atelier-line" data-melius-ui-id="atelier-line-copy">
          <span>{t.atelier.closingLeft}</span>
          <span />
          <span>{t.atelier.closingRight}</span>
        </div>
      </section>

      <section id="categories" className="category-section" data-melius-ui-id="category-section">
        {t.categories.map((item, index) => (
          <article
            key={item.id}
            className={index % 2 === 0 ? 'category-strip' : 'category-strip reverse'}
            data-melius-ui-id={`category-${item.id}`}
          >
            <div className="category-photo" data-melius-ui-id={`category-${item.id}-photo`}>
              <img src={item.image} alt={item.alt} />
            </div>
            <div className="category-copy" data-melius-ui-id={`category-${item.id}-copy`}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <a href="#products" className="explore-link" data-melius-ui-id={`category-${item.id}-cta`}>
                <img src={item.inset} alt="" aria-hidden="true" />
                <span>{item.cta}</span>
                <b>+</b>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="collage-section" data-melius-ui-id="collage-section">
        <div className="collage-copy" data-melius-ui-id="collage-copy">
          <p>{t.collage.eyebrow}</p>
          <h2>
            {t.collage.title} <sup>{t.collage.number}</sup>
          </h2>
        </div>
        {t.collage.images.map((item) => (
          <img key={item.id} className={`collage-image ${item.id}`} src={item.image} alt={item.alt} data-melius-ui-id={item.id} />
        ))}
      </section>

      <section className="poster-section" data-melius-ui-id="poster-section">
        <img src={aestheticianCareImage} alt={t.poster.alt} data-melius-ui-id="poster-image" />
        <div className="poster-pattern" />
        <div className="poster-words" data-melius-ui-id="poster-words">
          {t.poster.words.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </div>
      </section>

      <section id="products" className="products-section" data-melius-ui-id="products-section">
        <h2 data-melius-ui-id="products-title">{t.products.title}</h2>
        <div className="product-grid" data-melius-ui-id="product-grid">
          {t.products.items.map((item) => (
            <article key={item.id} className="product-item" data-melius-ui-id={`product-${item.id}`}>
              <div className="product-image-wrap">
                {item.badge ? (
                  <span className="product-badge" data-melius-ui-id={`product-${item.id}-badge`}>
                    % {item.badge}
                  </span>
                ) : null}
                <img src={item.image} alt={item.alt} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="brands" className="brands-section" data-melius-ui-id="brands-section">
        <h2 data-melius-ui-id="brands-title">{t.brands.title}</h2>
        <div className="brand-list" data-melius-ui-id="brand-list">
          {t.brands.items.map((item) => (
            <a href="#top" key={item.name} className="brand-row" data-melius-ui-id={`brand-${item.name.toLowerCase()}`}>
              <strong>{item.name}</strong>
              <span>
                {item.note}
                <small>{item.count}</small>
              </span>
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer" data-melius-ui-id="site-footer">
        <div className="footer-top" data-melius-ui-id="footer-contact">
          <h2>{t.footer.title}</h2>
          <address>
            <span>
              <b>{t.footer.addressLabel}</b>
              {t.footer.address}
            </span>
            <span>
              <b>{t.footer.projectLabel}</b>
              <a href={`mailto:${t.footer.email}`}>{t.footer.email}</a>
            </span>
            <span>
              <b>{t.footer.callLabel}</b>
              <a href={`tel:${t.footer.phone.replace(/\s/g, '')}`}>{t.footer.phone}</a>
            </span>
          </address>
        </div>
        <div className="footer-bottom" data-melius-ui-id="footer-bottom">
          <a href="#top">{t.brand}</a>
          <span>2026</span>
          <a href="#top">{t.footer.policy}</a>
          <a href="#top">{t.footer.terms}</a>
        </div>
        <div className="footer-hero" data-melius-ui-id="footer-hero-wordmark">
          <img src={deviceCareImage} alt="" aria-hidden="true" />
          <strong>{t.brand}</strong>
        </div>
      </footer>
    </main>
  );
}

export default App;
