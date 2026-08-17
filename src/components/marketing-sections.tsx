import Image from "next/image";
import { SavingsCalculator } from "@/components/savings-calculator";

const solutions = [
  ["01", "Промышленное", "Светильники для цехов, складов и производственных помещений."],
  ["02", "Уличное", "Решения для дорог, площадок и открытых территорий."],
  ["03", "Офисное", "Освещение рабочих и административных помещений."],
  ["04", "Взрывозащищённое", "Исполнение для объектов с особыми требованиями безопасности."],
  ["05", "Фитосвет", "Специализированные светильники для тепличных хозяйств."],
  ["06", "Агрессивные среды", "Освещение для животноводческих и сложных производственных условий."],
] as const;

const stages = [
  ["01", "Проектирование", "Система освещения и расчёт нагрузок."],
  ["02", "Производство", "Изготовление оборудования под задачу объекта."],
  ["03", "Монтаж", "Поставка и профессиональный монтаж системы."],
  ["04", "Запуск", "Шеф-монтаж и пусконаладочные работы."],
  ["05", "Сервис", "Диагностика, ремонт и модернизация."],
] as const;

const projects = [
  ["/images/industrial-floor.jpg", "Освещение производственного помещения", "Производственные помещения", "project-card project-card-tall"],
  ["/images/street-lighting.jpg", "Уличное освещение территории", "Уличные территории", "project-card"],
  ["/images/street-lighting-aerial.jpg", "Освещение дорожной развязки с высоты", "Дороги и инфраструктура", "project-card project-card-wide"],
] as const;

export function HeroSection() {
  return (
    <section id="top" className="hero-section scroll-mt-24">
      <div className="page-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Световые решения полного цикла</p>
          <h1>Свет, который работает как система.</h1>
          <p className="hero-lead">
            Промышленное LED-освещение и управление под ключ: от расчёта нагрузок до запуска и дальнейшего обслуживания.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contacts" className="button button-primary">
              Запросить расчёт <span aria-hidden="true">↗</span>
            </a>
            <a href="#solutions" className="button button-ghost">
              Посмотреть решения <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-note">Проектируем · производим · монтируем · обслуживаем</p>
        </div>

        <div className="hero-media">
          <div className="hero-image-main">
            <Image
              src="/images/industrial-hall.jpg"
              alt="Промышленное помещение с установленным освещением"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              priority
              quality={90}
            />
            <div className="hero-image-label">
              <span>Объект</span>
              <strong>Промышленное освещение</strong>
            </div>
          </div>

          <div className="hero-image-inset">
            <Image
              src="/images/control-cabinet.jpg"
              alt="Шкаф системы управления освещением АСУО Pi"
              fill
              sizes="(max-width: 640px) 48vw, 260px"
              className="object-cover"
              quality={88}
            />
            <div className="hero-inset-tag">АСУО Pi</div>
          </div>

          <div className="hero-coordinate" aria-hidden="true">
            КИРОВ / РФ<br />СОБСТВЕННОЕ ПРОИЗВОДСТВО
          </div>
        </div>
      </div>

      <div className="page-shell hero-stats" aria-label="Ключевые преимущества">
        <div><strong>до 30%</strong><span>потенциальная экономия с АСУО Pi*</span></div>
        <div><strong>5 лет</strong><span>гарантия на оборудование†</span></div>
        <div><strong>15+ лет</strong><span>опыт R&amp;D-команды</span></div>
        <div><strong>1 окно</strong><span>от проекта до сервиса</span></div>
      </div>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section id="solutions" className="section scroll-mt-24">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">По условиям объекта</p>
            <h2>Светильники для разных задач</h2>
          </div>
          <p>Проектируем системы с расчётом нагрузок и разрабатываем оборудование под требования конкретного объекта.</p>
        </div>

        <div className="solutions-grid">
          {solutions.map(([number, title, text]) => (
            <article key={number} className="solution-card">
              <span className="solution-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="solution-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        <a href="#contacts" className="text-link mt-8 inline-flex">
          Подобрать решение для объекта <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export function AsuoSection() {
  return (
    <section id="asuo" className="asuo-section scroll-mt-20">
      <div className="asuo-glow" aria-hidden="true" />
      <div className="page-shell relative z-10">
        <div className="asuo-header">
          <div>
            <p className="eyebrow text-cyan-300">Собственная разработка</p>
            <h2>АСУО Pi — управление освещением как единой системой</h2>
          </div>
          <p>
            Аппаратно-программный комплекс ПИКОЛАБ автоматизирует управление освещением. Заявленная экономия — до 30%.*
          </p>
        </div>

        <div className="asuo-showcase">
          <div className="asuo-photo">
            <Image
              src="/images/control-detail.jpg"
              alt="Аппаратная часть системы управления освещением АСУО Pi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              quality={90}
            />
            <div className="asuo-photo-label">
              <span>Аппаратная часть</span>
              <strong>Собственная сборка</strong>
            </div>
          </div>

          <div className="asuo-panel">
            <div className="status-row">
              <span className="status-dot" aria-hidden="true" />
              <span>АСУО Pi</span>
              <span>под конфигурацию объекта</span>
            </div>
            <div className="zone-map" aria-label="Условная визуализация конфигурации системы">
              {Array.from({ length: 24 }, (_, index) => (
                <span key={index} className={index % 5 === 0 || index % 7 === 0 ? "zone-active" : ""} />
              ))}
            </div>
            <div className="asuo-points">
              <div><span>01</span><p>Аппаратная и программная части в одном решении</p></div>
              <div><span>02</span><p>Проектирование, монтаж и настройка одной командой</p></div>
              <div><span>03</span><p>Гарантийное и постгарантийное обслуживание</p></div>
            </div>
            <a href="#contacts" className="button button-cyan">
              Обсудить АСУО Pi <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="calculator-wrap">
          <div className="calculator-heading">
            <p className="eyebrow text-cyan-300">Предварительная оценка</p>
            <h3>Посчитайте сценарий экономии</h3>
            <p>Модельный ориентир на основе выбранного процента. Точный результат определяется обследованием и расчётом объекта.</p>
          </div>
          <SavingsCalculator />
        </div>

        <p className="asuo-disclaimer">
          * Фактическая экономия зависит от режима эксплуатации, состава оборудования и исходного состояния системы.
        </p>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="section scroll-mt-24">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Принцип одного окна</p>
            <h2>Один подрядчик — весь цикл освещения</h2>
          </div>
          <p>Команда отвечает за совместимость проекта, оборудования, монтажа и настройки.</p>
        </div>

        <ol className="stages-list">
          {stages.map(([number, title, text]) => (
            <li key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProductionSection() {
  return (
    <section id="production" className="production-section scroll-mt-24">
      <div className="page-shell production-grid">
        <div className="production-copy">
          <p className="eyebrow">Собственная производственная база</p>
          <h2>Контроль на каждом этапе</h2>
          <p>
            Собственное производство позволяет контролировать сроки изготовления и стоимость продукции. Собственный ОТК обеспечивает контроль качества компонентов.
          </p>
          <div className="production-facts">
            <span>Собственное производство</span>
            <span>Отдел технического контроля</span>
            <span>Индивидуальная разработка</span>
            <span>Гарантия 5 лет†</span>
          </div>
        </div>

        <div className="production-media">
          <div className="production-image-large">
            <Image
              src="/images/luminaires.jpg"
              alt="Промышленные светильники ПИКОЛАБ на производстве"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              quality={90}
            />
          </div>
          <div className="production-image-small">
            <Image
              src="/images/custom-luminaire.jpg"
              alt="Изготовление нестандартного круглого светильника"
              fill
              sizes="(max-width: 640px) 48vw, 280px"
              className="object-cover"
              quality={88}
            />
          </div>
        </div>
      </div>

      <div className="page-shell rnd-strip">
        <span className="rnd-index">R&amp;D / 15+</span>
        <div>
          <p className="eyebrow">Разработка электроники</p>
          <h3>От технического задания до готового изделия</h3>
        </div>
        <p>
          R&amp;D-отдел разрабатывает электронику: от макета и прототипа до готового изделия. Опыт команды — более 15 лет.
        </p>
        <a href="#contacts" className="text-link">Обсудить разработку ↗</a>
      </div>
      <p className="page-shell production-disclaimer">
        † Условия гарантии уточняются для выбранного оборудования и фиксируются в договоре.
      </p>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section projects-section scroll-mt-24">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Оборудование в работе</p>
            <h2>Освещение помещений и территорий</h2>
          </div>
          <p>Промышленное и уличное освещение, светильники и шкафы управления ПИКОЛАБ.</p>
        </div>

        <div className="projects-grid">
          {projects.map(([src, alt, title, className]) => (
            <figure key={src} className={className}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700"
                quality={88}
              />
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
