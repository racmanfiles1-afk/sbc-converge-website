import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { BUCKS_LEADERS, GIA_LEADERS, PASTORAL_TEAM } from '../data/seedData';
import { isSafeHref } from '../utils/helpers';
import { PageHeader } from '../components/PageHeader';
import { SafeMediaImage } from '../components/EditorialPlate';
import { FacebookIcon } from '../components/SocialIcons';

export function AboutPage() {
  const { settings } = useChurchData();

  return (
    <div>
      <PageHeader
        kicker="About SBC CONVERGE · Est. 1998"
        title="Our Faith, Vision & Leadership"
        subtitle="Sorsogon Baptist Church Converge — committed to love God and love people, and empowered to make an impact in Sorsogon City and beyond."
      />

      {/* Vision & Mission */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="p-8 sm:p-10 rounded-xl bg-[#0B1730] text-white flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7C25A] mb-4">
                  Our Vision
                </p>
                <div className="w-12 h-px bg-[#D4A42B]/60 mb-6" aria-hidden="true" />
                <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.3] text-white">
                  “PROCLAIM THE GOSPEL TO ALL PEOPLE AND DISCIPLE THEM TO BE CHRISTLIKE.”
                </blockquote>
              </div>
              <p className="mt-8 text-sm font-serif italic text-[#E7C25A]">
                Matthew 28:19–20
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-xl bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-4">
                  Our Mission
                </p>
                <div className="w-12 h-px bg-[#B8860B]/50 mb-6" aria-hidden="true" />
                <blockquote className="font-serif text-2xl sm:text-3xl font-medium leading-[1.35] text-[#0F1F3D] dark:text-white">
                  “A COMMUNITY OF BELIEVERS FROM ALL WALKS OF LIFE, COMMITTED TO LOVE GOD AND LOVE PEOPLE; AND EMPOWERED TO MAKE AN IMPACT IN THE CITY OF SORSOGON AND BEYOND.”
                </blockquote>
              </div>
              <p className="mt-8 text-xs font-medium tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                {settings.tagline}
              </p>
            </div>
          </div>

          {/* Church Identity Strip */}
          <dl className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <dt className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                Church Name
              </dt>
              <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                SBC CONVERGE
              </dd>
              <dd className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Sorsogon Baptist Church Converge
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                Denomination
              </dt>
              <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                Baptist
              </dd>
              <dd className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Christ-centered, Bible-believing
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                Established
              </dt>
              <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white tabular-nums">
                1998
              </dd>
              <dd className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Serving faithful generations
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-[0.12em] uppercase text-slate-500 dark:text-slate-400">
                Location
              </dt>
              <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0F1F3D] dark:text-white">
                Sorsogon City
              </dd>
              <dd className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-start gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>Baribag, Bibincahan, Philippines</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Monthly Ordinance — First Sunday Lord Supper */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[16/9] lg:aspect-auto bg-[#0B1730] overflow-hidden">
              <img
                src="/assets/aistudio/LORD_SUPPER_a215e4ba.jpg"
                alt="Communion cup and bread during First Sunday Lord Supper at SBC CONVERGE"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                Church Ordinance · Monthly Observance
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white leading-tight">
                FIRST SUNDAY LORD SUPPER
              </h2>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0F1F3D] dark:text-[#E7C25A]">
                <Calendar className="w-4 h-4 text-[#B8860B] dark:text-[#E7C25A] shrink-0" />
                <span>Every First Sunday of the Month</span>
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Every first Sunday of the month, the SBC CONVERGE family comes together at the Lord’s table to remember the sacrificial love, broken body, and shed blood of Jesus Christ. We partake of the bread and the cup with humble, grateful hearts as we proclaim the Lord’s death until He comes.
              </p>
              <p className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-sm font-serif italic text-slate-500 dark:text-slate-400">
                “Do this in remembrance of me.” — 1 Corinthians 11:24–25
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Pastor Profile */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1529]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Pastoral Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              Meet Our Lead Pastors
            </h2>
          </div>

          <div className="bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[340px] bg-[#0B1730] overflow-hidden">
              <SafeMediaImage
                src={settings.pastorPhotoUrl}
                alt={settings.pastorName}
                className="w-full h-full object-cover object-[48%_35%]"
                fallback={{
                  kicker: settings.pastorTitle || 'Lead Pastor',
                  title: settings.pastorName,
                  subtitle: 'SBC CONVERGE · Sorsogon City',
                  scriptureRef: 'Jeremiah 3:15',
                  logoUrl: settings.logoUrl,
                  variant: 'navy',
                }}
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                {settings.pastorTitle || 'Lead Pastor'} · SBC CONVERGE
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                {settings.pastorName}
              </h3>

              <div className="mt-5 space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {settings.pastorBio ? (
                  <p className="whitespace-pre-line">{settings.pastorBio}</p>
                ) : (
                  <p>
                    {settings.pastorName} serves as the Lead Pastor of SBC CONVERGE (Sorsogon Baptist Church Converge) in Baribag, Bibincahan, Sorsogon City, Philippines. A fuller pastoral biography will be published here soon through the church office.
                  </p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4">
                {isSafeHref(settings.pastorFacebookUrl) && (
                  <a
                    href={settings.pastorFacebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>Facebook Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1F3D] dark:text-slate-200 hover:text-[#8A6408] dark:hover:text-[#E7C25A] transition-colors"
                >
                  Visit or Contact the Church
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Pastora Rose Profile */}
          <div className="mt-8 bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 lg:order-2 aspect-[16/9] lg:aspect-auto lg:min-h-[360px] bg-[#0B1730] overflow-hidden">
              <SafeMediaImage
                src="/assets/aistudio/PTRA_ROSE_45683808.jpg"
                alt="Pastora Rose Marianito beside the SBC CONVERGE welcome banner"
                className="w-full h-full object-cover object-[76%_30%]"
                fallback={{
                  kicker: 'Lead Pastor',
                  title: 'Pastora Rose Marianito',
                  subtitle: 'SBC CONVERGE · Sorsogon City',
                  logoUrl: settings.logoUrl,
                  variant: 'navy',
                }}
              />
            </div>

            <div className="lg:col-span-6 lg:order-1 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                Lead Pastor · SBC CONVERGE
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                Pastora Rose Marianito
              </h3>

              <div className="mt-5 space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                <p>
                  Pastora Rose (Rosalinda Marianito) serves alongside Pastor Arnel Marianito as Lead Pastor of SBC CONVERGE in Baribag, Bibincahan, Sorsogon City. With a steadfast and compassionate heart for ministry, she walks closely with the congregation through faithful prayer, spiritual guidance, and genuine care for individuals and families.
                </p>
                <p>
                  Her warm presence and devoted commitment reflect the welcoming spirit of the church across its ministries and community outreach—including its heart for nurturing young lives through the Batit World Child Development Center (PH469)—inspiring believers of every generation to grow closer to Jesus Christ.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.facebook.com/rosalinda.marianito"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span>Facebook Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8F9FB] dark:bg-[#0F1B33]">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Pastoral Team
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Alongside Lead Pastors <strong className="text-[#0F1F3D] dark:text-white font-semibold">Pastor Arnel and Pastora Rose Marianito</strong>, SBC CONVERGE is faithfully served by our Assistant Pastors:
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-6">
              {PASTORAL_TEAM.map((pastor) => (
                <article
                  key={pastor.id}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-xl overflow-hidden bg-white dark:bg-[#0B1529] border border-slate-200 dark:border-slate-800 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1730]">
                    <SafeMediaImage
                      src={pastor.imageUrl}
                      alt={pastor.name}
                      className={`w-full h-full object-cover ${pastor.imagePosition || 'object-center'}`}
                      fallback={{
                        title: pastor.name,
                        logoUrl: settings.logoUrl,
                        variant: 'navy',
                        compact: true,
                      }}
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1F3D] dark:text-white">
                      {pastor.name}
                    </h3>
                    {isSafeHref(pastor.facebookUrl) && (
                      <a
                        href={pastor.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${pastor.name} on Facebook`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FacebookIcon className="w-3.5 h-3.5" />
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Director (PD) */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB] dark:bg-[#080F1E] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Church Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              Project Director (PD)
            </h2>
          </div>

          <div className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-[#0B1730] overflow-hidden">
              <SafeMediaImage
                src="/assets/aistudio/MARISSA_aef79012.jpg"
                alt="Marissa M. Remorta, Project Director"
                className="w-full h-full object-cover object-[50%_62%]"
                fallback={{
                  kicker: 'Project Director (PD)',
                  title: 'Marissa M. Remorta',
                  subtitle: 'SBC CONVERGE · Sorsogon City',
                  logoUrl: settings.logoUrl,
                  variant: 'navy',
                }}
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                Project Director (PD) · SBC CONVERGE
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F1F3D] dark:text-white">
                Marissa M. Remorta
              </h3>

              <p className="mt-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Marissa M. Remorta serves as Project Director (PD), guiding the planning, coordination, and faithful stewardship of SBC CONVERGE’s projects and child development programs. With a joyful heart for service, she works closely alongside church leaders, staff, and volunteers to nurture children, support families, and carry out meaningful outreach in the community.
              </p>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4">
                <a
                  href="https://www.facebook.com/marissa.remorta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                  <span>Facebook Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Converge Leaders */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0B1529] border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A6408] dark:text-[#E7C25A] mb-2">
              Youth Ministry Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F1F3D] dark:text-white">
              CONVERGE LEADERS
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Converge Leaders are dedicated young servants of SBC CONVERGE who step up to guide, encourage, and disciple their fellow youth in walking with Christ. Through weekly fellowships, worship, prayer, and genuine accountability, they model Christlike love and servant leadership—empowering the next generation to grow in faith and make a lasting impact.
            </p>
          </div>

          {[
            {
              key: 'bucks',
              title: 'BUCKS LEADERS',
              subtitle: 'Boys United for Christ Kingdom in Sorsogon',
              fallbackKicker: 'BUCKS Leader',
              members: BUCKS_LEADERS,
            },
            {
              key: 'gia',
              title: 'GIA LEADERS',
              subtitle: 'Girls in Action',
              fallbackKicker: 'GIA Leader',
              members: GIA_LEADERS,
            },
          ].map((group, idx) => (
            <div key={group.key} className={idx > 0 ? 'mt-14 pt-12 border-t border-slate-200/80 dark:border-slate-800/80' : ''}>
              <div className="mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1F3D] dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.12em] uppercase text-[#8A6408] dark:text-[#E7C25A]">
                  {group.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-5">
                {group.members.map((leader) => (
                  <article
                    key={leader.id}
                    className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] rounded-xl overflow-hidden bg-[#F8F9FB] dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1730]">
                      <SafeMediaImage
                        src={leader.imageUrl}
                        alt={leader.placeholder ? `${group.title} — To Be Followed` : leader.name}
                        className={`w-full h-full object-cover ${leader.imagePosition || 'object-center'}`}
                        fallback={{
                          kicker: group.fallbackKicker,
                          title: leader.name,
                          subtitle: leader.placeholder ? undefined : 'Photo to follow',
                          logoUrl: settings.logoUrl,
                          variant: 'navy',
                          compact: true,
                        }}
                      />
                    </div>
                    <div className="p-4 text-center flex-1 flex items-center justify-center">
                      <h4
                        className={`font-serif text-lg sm:text-xl font-semibold leading-snug ${
                          leader.placeholder
                            ? 'italic text-slate-500 dark:text-slate-400'
                            : 'text-[#0F1F3D] dark:text-white'
                        }`}
                      >
                        {leader.name}
                      </h4>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
