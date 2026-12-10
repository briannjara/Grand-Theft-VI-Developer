import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import loaderLogo from '../assets/brand/loader-logo.svg'
import hostedMedia from '../assets/hosted-media.json'
import {
  LINKS,
  navbar,
  hero,
  meetTheDeveloper,
  services,
  miami,
  highlights,
  clients,
  blog,
  footer,
} from './content.js'

gsap.registerPlugin(ScrollTrigger)

const desktopHeroAssets = import.meta.glob('../assets/site/hero/desktop/*.avif', {
  eager: true,
  import: 'default',
})
const mobileHeroAssets = import.meta.glob('../assets/site/hero/mobile/*.avif', {
  eager: true,
  import: 'default',
})
const meetAssets = import.meta.glob('../assets/site/meet-the-developer/*.avif', {
  eager: true,
  import: 'default',
})
const serviceAssets = import.meta.glob('../assets/site/services/*.avif', {
  eager: true,
  import: 'default',
})
const highlightAssets = import.meta.glob('../assets/site/highlights/*.avif', {
  eager: true,
  import: 'default',
})
const clientAssets = import.meta.glob('../assets/site/clients/*.avif', {
  eager: true,
  import: 'default',
})
const blogAssets = import.meta.glob('../assets/site/blog/*.avif', {
  eager: true,
  import: 'default',
})
const footerAssets = import.meta.glob('../assets/site/footer/*.avif', {
  eager: true,
  import: 'default',
})

const desktopAsset = (name) =>
  desktopHeroAssets[`../assets/site/hero/desktop/${name}.avif`]
const mobileAsset = (name) =>
  mobileHeroAssets[`../assets/site/hero/mobile/${name}.avif`]
const meetAsset = (name) => meetAssets[`../assets/site/meet-the-developer/${name}.avif`]
const serviceAsset = (name) => serviceAssets[`../assets/site/services/${name}.avif`]
const highlightAsset = (name) => highlightAssets[`../assets/site/highlights/${name}.avif`]
const clientAsset = (name) => clientAssets[`../assets/site/clients/${name}.avif`]
const blogAsset = (name) => blogAssets[`../assets/site/blog/${name}.avif`]
const footerAsset = (name) => footerAssets[`../assets/site/footer/${name}.avif`]
const cloudinaryVideo = (source, transformations) => {
  const asset = new URL(source)
  const uploadPath = '/video/upload/'

  if (!asset.pathname.includes(uploadPath)) {
    throw new Error('The hosted video URL is not a Cloudinary upload URL.')
  }

  asset.pathname = asset.pathname.replace(
    uploadPath,
    `${uploadPath}${transformations.join('/')}/`,
  )
  return asset.href
}
const cloudinaryPoster = (source, transformations = []) => {
  const asset = new URL(source)
  const uploadPath = '/video/upload/'

  if (!asset.pathname.includes(uploadPath)) {
    throw new Error('The hosted video URL is not a Cloudinary upload URL.')
  }

  const posterTransformations = [...transformations, 'so_0,f_jpg,q_auto']
  asset.pathname = asset.pathname.replace(
    uploadPath,
    `${uploadPath}${posterTransformations.join('/')}/`,
  )
  asset.pathname = asset.pathname.replace(/\.mp4$/i, '.jpg')
  return asset.href
}
const servicesVideo = {
  desktop: cloudinaryVideo(hostedMedia.services.video, [
    'ac_none',
    'ki_0.15',
    'f_auto',
    'q_auto',
  ]),
  desktopPoster: cloudinaryPoster(hostedMedia.services.video),
  mobile: cloudinaryVideo(hostedMedia.services.video, [
    'c_fill,ar_9:16,g_auto,w_720',
    'ac_none',
    'ki_0.15',
    'f_auto',
    'q_auto',
  ]),
  mobilePoster: cloudinaryPoster(hostedMedia.services.video, [
    'c_fill,ar_9:16,g_auto,w_720',
  ]),
}
const cityVideo = {
  desktop: cloudinaryVideo(hostedMedia.city.video, [
    'ac_none',
    'ki_0.15',
    'f_auto',
    'q_auto',
  ]),
  desktopPoster: cloudinaryPoster(hostedMedia.city.video),
  mobile: cloudinaryVideo(hostedMedia.city.video, [
    'c_fill,ar_9:16,g_auto,w_720',
    'ac_none',
    'ki_0.15',
    'f_auto',
    'q_auto',
  ]),
  mobilePoster: cloudinaryPoster(hostedMedia.city.video, [
    'c_fill,ar_9:16,g_auto,w_720',
  ]),
}
const shardNames = Array.from({ length: 10 }, (_, index) =>
  `shard-${String(index + 1).padStart(2, '0')}`,
)

function HeroLayer({ name, className = '' }) {
  return (
    <picture className={className} aria-hidden="true">
      <source media="(max-width: 720px)" srcSet={mobileAsset(name)} />
      <img src={desktopAsset(name)} alt="" />
    </picture>
  )
}

function CardCarousel({ label, className = '', children }) {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    const track = trackRef.current
    if (!track) return

    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <div className={`card-carousel ${className}`}>
      <div className="card-carousel-track" ref={trackRef} role="list" aria-label={label}>
        {children}
      </div>
      <div className="card-carousel-controls">
        <button type="button" aria-label={`Previous ${label}`} onClick={() => scroll(-1)}>
          ←
        </button>
        <button type="button" aria-label={`Next ${label}`} onClick={() => scroll(1)}>
          →
        </button>
      </div>
    </div>
  )
}

function App() {
  const [isReady, setIsReady] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia('(max-width: 720px)').matches,
  )
  const loaderRef = useRef(null)
  const heroRef = useRef(null)
  const artRef = useRef(null)
  const detailsRef = useRef(null)
  const disclaimerRef = useRef(null)
  const glowRef = useRef(null)
  const heroHireRef = useRef(null)
  const headerHireRef = useRef(null)
  const servicesRef = useRef(null)
  const servicesVideoRef = useRef(null)
  const cityRef = useRef(null)
  const cityVideoRef = useRef(null)
  const previousIsMobileRef = useRef(isMobile)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 720px)')
    const onChange = (event) => setIsMobile(event.matches)

    mobileQuery.addEventListener('change', onChange)
    return () => mobileQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const glow = glowRef.current
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!glow || !pointerQuery.matches || reducedMotionQuery.matches) return undefined

    const setX = gsap.quickSetter(glow, 'x', 'px')
    const setY = gsap.quickSetter(glow, 'y', 'px')
    let pointer
    const positionGlow = (x, y) => {
      const diameter = Math.max(window.innerWidth, window.innerHeight) * 1.5
      setX(x - diameter / 2)
      setY(y - diameter / 2)
    }
    const centerGlow = () => {
      if (pointer) {
        positionGlow(pointer.x, pointer.y)
      } else {
        positionGlow(window.innerWidth / 2, window.innerHeight / 2)
      }
    }
    const moveGlow = (event) => {
      pointer = { x: event.clientX, y: event.clientY }
      positionGlow(pointer.x, pointer.y)
    }

    centerGlow()
    window.addEventListener('pointermove', moveGlow, { passive: true })
    window.addEventListener('resize', centerGlow)

    return () => {
      window.removeEventListener('pointermove', moveGlow)
      window.removeEventListener('resize', centerGlow)
      gsap.killTweensOf(glow)
    }
  }, [])

  useEffect(() => {
    if (previousIsMobileRef.current === isMobile) return
    previousIsMobileRef.current = isMobile

    const videos = [servicesVideoRef.current, cityVideoRef.current]
    videos.forEach((video) => video?.load())
  }, [isMobile])

  useEffect(() => {
    let cancelled = false
    let intro
    const loadingScreen = loaderRef.current

    const preparePage = async () => {
      try {
        const fontFaces = await Promise.all([
          document.fonts.load('400 16px Outfit'),
          document.fonts.load('600 16px Outfit'),
          document.fonts.load('700 16px "Barlow Condensed"'),
          document.fonts.load('900 16px "Barlow Condensed"'),
        ])
        const imageSources = [
          loaderLogo,
          ...Object.values(desktopHeroAssets),
          ...Object.values(mobileHeroAssets),
        ]
        await Promise.all(
          imageSources.map((src) => {
            const image = new Image()
            image.src = src
            return image.decode()
          }),
        )
        await document.fonts.ready

        if (fontFaces.some((faces) => faces.length === 0)) {
          throw new Error('A local portfolio font did not load.')
        }
        if (cancelled) return

        const art = artRef.current
        const loader = loadingScreen
        if (!art || !loader) {
          throw new Error('The hero intro is not mounted.')
        }
        const poster = art.querySelector('.hero-poster')
        const posterLogo = art.querySelector('.hero-poster-logo')
        const shards = [...art.querySelectorAll('.hero-shard')]
        const logoVi = art.querySelector('.hero-logo-vi')
        const logoGta = art.querySelector('.hero-logo-gta')
        const logoLayers = [logoVi, logoGta]

        if (!poster || !posterLogo || shards.length !== 10 || !logoVi || !logoGta) {
          throw new Error('The hero intro artwork is incomplete.')
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.set([poster, posterLogo], { autoAlpha: 1 })
          gsap.set([...shards, ...logoLayers], { autoAlpha: 0 })
          gsap.to(loader, {
            autoAlpha: 0,
            duration: 0.3,
            ease: 'power1.out',
            onComplete: () => {
              if (!cancelled) setIsReady(true)
            },
          })
          return
        }

        const shardOffsets = [
          [-22, -12],
          [-9, -18],
          [15, -14],
          [24, -9],
          [-18, 9],
          [7, 19],
          [20, 12],
          [13, -16],
          [-16, 18],
          [5, -23],
        ]

        gsap.set([poster, posterLogo], { autoAlpha: 0 })
        shards.forEach((shard, index) => {
          const [xPercent, yPercent] = shardOffsets[index]
          gsap.set(shard, {
            autoAlpha: 0,
            xPercent,
            yPercent,
            scale: 1.12,
            rotate: index % 2 === 0 ? -2 : 2,
          })
        })
        gsap.set(logoVi, { autoAlpha: 0, yPercent: 10, scale: 0.86 })
        gsap.set(logoGta, { autoAlpha: 0, yPercent: -10, scale: 0.9 })
        gsap.set([detailsRef.current, disclaimerRef.current], {
          autoAlpha: 0,
          y: 20,
        })

        intro = gsap.timeline()
        intro
          .to(loader, {
            autoAlpha: 0,
            duration: 0.55,
            ease: 'power2.inOut',
            onComplete: () => {
              if (!cancelled) setIsReady(true)
            },
          }, 0.12)
          .to(shards, {
            autoAlpha: 1,
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            rotate: 0,
            duration: 0.78,
            stagger: 0.04,
            ease: 'power3.out',
          }, 0)
          .to(logoVi, {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
          }, 0.48)
          .to(logoGta, {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            duration: 0.55,
            ease: 'power2.out',
          }, 1)
          .to([poster, posterLogo], {
            autoAlpha: 1,
            duration: 0.4,
            ease: 'power2.out',
          }, 1.45)
          .to([...shards, ...logoLayers], {
            autoAlpha: 0,
            duration: 0.18,
            ease: 'power1.out',
          }, 1.75)
          .to([detailsRef.current, disclaimerRef.current], {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.07,
            ease: 'power2.out',
          }, 1.8)
      } catch (error) {
        if (cancelled) return
        console.error('Portfolio preload or hero intro failed.', error)
        setLoadError(true)
      }
    }

    preparePage()

    return () => {
      cancelled = true
      intro?.kill()
      gsap.killTweensOf(loadingScreen)
    }
  }, [])

  useEffect(() => {
    if (!isReady) return undefined

    const headerHire = headerHireRef.current
    const heroHire = heroHireRef.current
    const videoTracks = [
      { section: servicesRef.current, video: servicesVideoRef.current },
      { section: cityRef.current, video: cityVideoRef.current },
    ].map(({ section, video }) => ({
      section,
      video,
      duration: 0,
      progress: 0,
      seekFrame: 0,
    }))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      gsap.set(headerHire, { autoAlpha: 1, clearProps: 'transform' })
      return undefined
    }

    const seekVideo = (track) => {
      if (!track.video || !track.duration || track.video.readyState < 2 || track.video.seeking) return
      const time = track.progress * track.duration
      if (Math.abs(track.video.currentTime - time) > 0.02) track.video.currentTime = time
    }

    const scheduleVideoSeek = (track) => {
      if (track.seekFrame) return
      track.seekFrame = requestAnimationFrame(() => {
        track.seekFrame = 0
        seekVideo(track)
      })
    }

    const removeVideoListeners = videoTracks.map((track) => {
      const onLoadedMetadata = () => {
        if (Number.isFinite(track.video.duration)) {
          track.duration = track.video.duration
          scheduleVideoSeek(track)
        }
      }
      const onLoadedData = () => scheduleVideoSeek(track)
      const onSeeked = () => scheduleVideoSeek(track)

      track.video?.addEventListener('loadedmetadata', onLoadedMetadata)
      track.video?.addEventListener('loadeddata', onLoadedData)
      track.video?.addEventListener('seeked', onSeeked)
      if (track.video?.readyState >= 1) onLoadedMetadata()

      return () => {
        track.video?.removeEventListener('loadedmetadata', onLoadedMetadata)
        track.video?.removeEventListener('loadeddata', onLoadedData)
        track.video?.removeEventListener('seeked', onSeeked)
        if (track.seekFrame) cancelAnimationFrame(track.seekFrame)
      }
    })

    const moveHeaderHireToHero = () => {
      if (!headerHire || !heroHire) return
      gsap.set(headerHire, { clearProps: 'transform' })
      const headerRect = headerHire.getBoundingClientRect()
      const heroRect = heroHire.getBoundingClientRect()
      gsap.set(headerHire, {
        x: heroRect.left - headerRect.left,
        y: heroRect.top - headerRect.top,
        scaleX: heroRect.width / headerRect.width,
        scaleY: heroRect.height / headerRect.height,
        transformOrigin: 'top left',
        autoAlpha: 0,
      })
    }
    const onResize = () => {
      if (window.scrollY < 1) moveHeaderHireToHero()
    }
    window.addEventListener('resize', onResize)

    const context = gsap.context(() => {
      moveHeaderHireToHero()

      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 0.9}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (trigger) => {
            if (headerHire) {
              headerHire.style.pointerEvents = trigger.progress > 0.55 ? 'auto' : 'none'
            }
          },
        },
      })

      heroTimeline
        .to(artRef.current, {
          autoAlpha: 0,
          scale: 0.84,
          yPercent: -8,
          ease: 'none',
        }, 0)
        .to(detailsRef.current, {
          autoAlpha: 0,
          scale: 0.9,
          y: -36,
          ease: 'none',
        }, 0)
        .to(disclaimerRef.current, {
          autoAlpha: 0,
          y: -18,
          ease: 'none',
        }, 0)
        .to(heroHire, {
          autoAlpha: 0,
          ease: 'none',
        }, 0.2)
        .to(headerHire, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          ease: 'power2.inOut',
        }, 0.2)

      videoTracks.forEach((track) => {
        ScrollTrigger.create({
          trigger: track.section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (trigger) => {
            track.progress = trigger.progress
            scheduleVideoSeek(track)
          },
        })
      })
    })

    ScrollTrigger.refresh()

    return () => {
      context.revert()
      removeVideoListeners.forEach((removeListeners) => removeListeners())
      window.removeEventListener('resize', onResize)
    }
  }, [isReady])

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" ref={glowRef} />
      <div className="site-content" inert={!isReady}>
        <header className="site-header">
          <a className="brand-mark" href={LINKS.home} aria-label="Grand Theft Developer home">
            {navbar.brand}
          </a>

          <nav className="header-actions" aria-label="Main navigation">
            <a className="hire-button header-hire-button" href={LINKS.hire} ref={headerHireRef}>
              {navbar.hire}
            </a>
            <span className="menu-mark" aria-hidden="true">
              <span />
              <span />
            </span>
          </nav>
        </header>

        <main>
          <section className="hero" id="top" aria-labelledby="hero-title" ref={heroRef}>
            <div className="hero-art" ref={artRef}>
              <picture className="hero-poster">
                <source media="(max-width: 720px)" srcSet={mobileAsset('poster')} />
                <img src={desktopAsset('poster')} alt={hero.posterAlt} />
              </picture>

              {shardNames.map((name) => (
                <HeroLayer key={name} name={name} className="hero-shard" />
              ))}
              <HeroLayer name="logo-vi" className="hero-logo-layer hero-logo-vi" />
              <HeroLayer name="logo-gta" className="hero-logo-layer hero-logo-gta" />
              <HeroLayer name="poster-logo" className="hero-poster-logo" />
            </div>

            <div className="hero-details" ref={detailsRef}>
              <div className="hero-heading">
                <h1 id="hero-title">{hero.tagline}</h1>
                <p>{hero.booking}</p>
              </div>

              <a className="hire-button hero-hire-button" href={LINKS.hire} ref={heroHireRef}>
                {hero.hire}
              </a>

              <ul className="tech-tags" aria-label="Technologies">
                {hero.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>

            <p className="hero-disclaimer" ref={disclaimerRef}>{hero.disclaimer}</p>
          </section>

          <section className="meet-section" aria-labelledby="meet-title">
            <div className="meet-scene">
              <img className="meet-scene-image" src={meetAsset('scene')} alt="" />
              <div className="meet-scene-shade" />
              <div className="meet-scene-copy">
                <span>{meetTheDeveloper.sceneEyebrow}</span>
                <h2 id="meet-title">{meetTheDeveloper.title}</h2>
                <a className="play-link" href={LINKS.watch}>
                  <span className="play-icon" aria-hidden="true">▶</span>
                  <span>{meetTheDeveloper.featured.action}</span>
                </a>
              </div>
            </div>

            <div className="meet-content">
              <a className="featured-project" href={LINKS.watch}>
                <picture className="featured-project-image">
                  <source media="(max-width: 720px)" srcSet={meetAsset('featured-mobile')} />
                  <img src={meetAsset('featured-desktop')} alt={meetTheDeveloper.featured.alt} />
                </picture>
                <span className="project-copy">
                  <span className="project-eyebrow">{meetTheDeveloper.featured.eyebrow}</span>
                  <span className="project-title">{meetTheDeveloper.featured.title}</span>
                  <span className="project-action">{meetTheDeveloper.featured.action} <span aria-hidden="true">↗</span></span>
                </span>
              </a>

              <div className="project-grid">
                {meetTheDeveloper.projects.map((project) => (
                  <a className="project-card" href={LINKS.projects} key={project.title}>
                    <img src={meetAsset(project.image)} alt={project.alt} />
                    <span className="project-card-copy">
                      <span className="project-eyebrow">{project.eyebrow}</span>
                      <span className="project-title">{project.title}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="services-section" aria-label="Services" ref={servicesRef}>
            <div className="services-stage" aria-hidden="true">
              <video
                className="services-video"
                ref={servicesVideoRef}
                muted
                playsInline
                preload="auto"
                poster={isMobile ? servicesVideo.mobilePoster : servicesVideo.desktopPoster}
              >
                <source media="(max-width: 720px)" src={servicesVideo.mobile} />
                <source src={servicesVideo.desktop} />
              </video>
              <div className="services-video-shade" />
            </div>

            <div className="services-content">
              <a className="service-card service-rescue" href={LINKS.services}>
                <picture className="service-card-image">
                  <source media="(max-width: 720px)" srcSet={serviceAsset('card-tall-mobile')} />
                  <img src={serviceAsset('card-tall-desktop')} alt={services.rescue.alt} />
                </picture>
                <span className="service-card-shade" />
                <span className="service-card-copy">
                  <span className="service-title">{services.rescue.title}</span>
                  <span className="service-description">{services.rescue.description}</span>
                  <span className="service-action">{services.rescue.action} <span aria-hidden="true">↗</span></span>
                </span>
              </a>

              <a className="service-card service-builds" href={LINKS.services}>
                <img className="service-card-image" src={serviceAsset('card-short')} alt={services.builds.alt} />
                <span className="service-card-shade" />
                <span className="service-card-copy">
                  <span className="project-eyebrow">{services.builds.eyebrow}</span>
                  <span className="service-title">{services.builds.title}</span>
                  <span className="service-description">{services.builds.description}</span>
                  <span className="service-action">{services.builds.action} <span aria-hidden="true">↗</span></span>
                </span>
              </a>
            </div>
          </section>

          <section className="city-section" aria-labelledby="city-title" ref={cityRef}>
            <div className="city-stage">
              <video
                className="city-video"
                ref={cityVideoRef}
                muted
                playsInline
                preload="auto"
                poster={isMobile ? cityVideo.mobilePoster : cityVideo.desktopPoster}
                aria-hidden="true"
              >
                <source media="(max-width: 720px)" src={cityVideo.mobile} />
                <source src={cityVideo.desktop} />
              </video>
              <div className="city-video-shade" />
              <div className="city-copy">
                <h2 id="city-title">{miami.title}</h2>
                <p>{miami.bio}</p>
              </div>
            </div>
          </section>

          <section className="highlights-section" aria-label="Highlights">
            <div className="highlights-content">
              {highlights.map((card, index) => (
                <a
                  className={`highlight-card${index % 2 ? ' highlight-card-reverse' : ''}`}
                  href={LINKS.projects}
                  key={card.title}
                >
                  <img src={highlightAsset(card.image)} alt={card.alt} />
                  <span className="highlight-shade" />
                  <span className="highlight-copy">
                    <span className="project-eyebrow">{card.eyebrow}</span>
                    <span className="highlight-title">{card.title}</span>
                    <span className="highlight-description">{card.description}</span>
                    <span className="service-action">{card.action} <span aria-hidden="true">↗</span></span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="clients-section" aria-labelledby="clients-title">
            <div className="section-heading">
              <h2 id="clients-title">{clients.title}</h2>
              <a href={LINKS.clients}>{clients.viewAll} <span aria-hidden="true">↗</span></a>
            </div>
            <CardCarousel label={clients.title} className="clients-carousel">
              {clients.cards.map((card) => (
                <a className="client-card" href={LINKS.clients} key={card.title} role="listitem">
                  <img src={clientAsset(card.image)} alt={card.alt} />
                  <span className="project-card-shade" />
                  <span className="client-card-copy">
                    <span className="project-eyebrow">{card.eyebrow}</span>
                    <span className="client-title">{card.title}</span>
                    <span className="project-action">{card.action} <span aria-hidden="true">↗</span></span>
                  </span>
                </a>
              ))}
            </CardCarousel>
          </section>

          <section className="blog-section" aria-labelledby="blog-title">
            <div className="section-heading">
              <h2 id="blog-title">{blog.title}</h2>
              <a href={LINKS.blog}>{blog.viewAll} <span aria-hidden="true">↗</span></a>
            </div>
            <CardCarousel label={blog.title} className="blog-carousel">
              {blog.posts.map((post) => (
                <a className="blog-card" href={LINKS.blog} key={post.title} role="listitem">
                  <img src={blogAsset(post.image)} alt={post.alt} />
                  <span className="blog-card-copy">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-title">{post.title}</span>
                  </span>
                </a>
              ))}
            </CardCarousel>
          </section>
        </main>

        <footer className="site-footer">
          <a className="footer-logo" href={LINKS.home} aria-label="Grand Theft Developer home">
            <img src={footerAsset('logo')} alt={footer.logoAlt} />
          </a>
          <a className="build-pill" href={LINKS.build}>
            <span className="build-pill-copy">
              <span>{footer.buildTitle}</span>
              <span>{footer.buildDescription}</span>
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          <div className="footer-navigation">
            <nav className="footer-socials" aria-label="Social links">
              {footer.socials.map((social) => (
                <a href={LINKS[social.link]} key={social.label}>{social.label}</a>
              ))}
            </nav>
            <nav className="footer-links" aria-label="Footer links">
              {footer.links.map((link) => (
                <a href={LINKS[link.link]} key={link.label}>{link.label}</a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <p>{footer.copyright} {footer.disclaimer}</p>
            <div className="developer-rating">
              <strong>{footer.badgeTitle}</strong>
              <span>{footer.badgeDescription}</span>
            </div>
          </div>
        </footer>
      </div>

      {!isReady && (
        <div
          className={`loading-screen${loadError ? ' loading-screen-error' : ''}`}
          ref={loaderRef}
          role={loadError ? 'alert' : 'status'}
          aria-label={loadError ? undefined : 'Loading portfolio'}
        >
          <img className="loading-mark" src={loaderLogo} alt="" />
          {loadError && (
            <p className="loading-error-message">
              Unable to load the portfolio. Check your connection and refresh.
            </p>
          )}
        </div>
      )}
    </>
  )
}

export default App
