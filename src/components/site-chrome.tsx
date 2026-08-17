import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-shell header-main flex h-20 items-center justify-between gap-5">
        <a href="#top" aria-label="ПИКОЛАБ — на главную" className="shrink-0">
          <Image
            src="/images/pikolab-logo-dark.png"
            alt="ПИКОЛАБ"
            width={700}
            height={72}
            className="h-auto w-[205px] sm:w-[260px]"
            priority
          />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-7 xl:flex">
          <a href="#solutions">Решения</a>
          <a href="#asuo">АСУО Pi</a>
          <a href="#production">Производство</a>
          <a href="#services">Услуги</a>
          <a href="#projects">Проекты</a>
        </nav>

        <a href="#contacts" className="button button-small button-dark">
          <span className="hidden sm:inline">Обсудить объект</span>
          <span className="sm:hidden">Расчёт</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <nav aria-label="Мобильная навигация" className="mobile-nav xl:hidden">
        <div className="page-shell">
          <a href="#solutions">Решения</a>
          <a href="#asuo">АСУО Pi</a>
          <a href="#production">Производство</a>
          <a href="#services">Услуги</a>
          <a href="#projects">Проекты</a>
        </div>
      </nav>
    </header>
  );
}

export function ContactSection() {
  return (
    <section id="contacts" className="contact-section scroll-mt-20">
      <div className="page-shell contact-grid">
        <div>
          <p className="eyebrow text-amber-400">Обсудим ваш объект</p>
          <h2>Получите решение под конкретную задачу</h2>
        </div>
        <div className="contact-copy">
          <p>
            Опишите тип объекта, площадь, высоту монтажа и режим работы. Специалист уточнит исходные данные для расчёта.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+79127235701" className="button button-primary">
              +7 912 723-57-01
            </a>
            <a href="mailto:rnd@pico-lab.ru?subject=Расчёт%20освещения" className="button button-outline-light">
              rnd@pico-lab.ru ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <Image
          src="/images/pikolab-logo-light.png"
          alt="ПИКОЛАБ"
          width={700}
          height={72}
          className="h-auto w-[250px]"
        />
        <div>
          <span>ООО «ПИКОЛАБ»</span>
          <span>610000, г. Киров, ул. Свободы, д. 69</span>
        </div>
        <div>
          <a href="tel:+79127235701">+7 912 723-57-01</a>
          <a href="mailto:rnd@pico-lab.ru">rnd@pico-lab.ru</a>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© 2026 ООО «ПИКОЛАБ»</span>
        <span>ИНН 4345540830 · ОГРН 1254300008335</span>
      </div>
    </footer>
  );
}
