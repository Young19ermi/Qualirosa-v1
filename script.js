gsap.registerPlugin(ScrollTrigger,SplitType);
document.addEventListener("DOMContentLoaded", () => {
  // Initialize a new Lenis instance for smooth scrolling
  const lenis = new Lenis();

  // Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
  lenis.on('scroll', ScrollTrigger.update);

  // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
  // This ensures Lenis's smooth scroll animation updates on each GSAP tick
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Convert time from seconds to milliseconds
  });

  // Disable lag smoothing in GSAP to prevent any delay in scroll animations
  gsap.ticker.lagSmoothing(0);





  const t1 = gsap.timeline({
    delay: 0.3,
    defaults: { duration: 0.5, ease: "hop" }
  });

  t1.to(".spinner", { opacity: 0, duration: 0.5 });
  t1.to("#word-1 h1", { y: "0%", duration: 0 });
  t1.to("#word-2 h1", { y: "0%", duration: 0 }, "<");

  gsap.to(".divider", {
    scaleY: 4,
    duration: 0.5,
    transformOrigin: "center top",
    delay: 0.2
  });

  gsap.to(".divider", {
    opacity: 0,
    duration: 0.1,
    delay: 1
  });

  t1.to("#word-1 h1", { y: "100%", opacity: 0, duration: 1, delay: 0.3 });
  t1.to("#word-2 h1", { y: "-100%", opacity: 0, duration: 1 }, "<");

  t1.to(".block", {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
    duration: 1,
    stagger: 0.2,
    delay: 0.1,
    onStart: () => gsap.to("hero-img", { scale: 1, duration: 1, ease: "hop" }),
  });

  t1.to(".loader", {
    opacity: 0,
    duration: 2,
    pointerEvents: "none",
    onComplete: () => {
      document.getElementById("heroVideo").play();
    }
  });

  // t1.to(".hero-img", { scale: 1, duration: 1, ease: "hop" });

  t1.to(
    [".nav", ".line h1", ".line p"],
    {
      y: "0%",
      opacity: 1,
      duration: 2.5,
      stagger: 0.2
    },
    "<"
  );

  t1.to([".cta", ".cta-icon"], {
    scale: 1,
    duration: 2.75,
    stagger: 0.75,
    delay: 0.5
  }, "<");

  t1.fromTo(
    ".cta-label p",
    {
      opacity: 0,
    },
    {
      opacity: 1,
      duration: 2.5
    },
    "<"
  );




// Reveal animation for text
const splitTypes = document.querySelectorAll(".reveal-type");

splitTypes.forEach((el) => {
  const fg = el.dataset.fgColor || "#ffffff";

  const text = new SplitType(el, {
    types: "words",
    preserveWhitespace: true
  });

  text.words.forEach((word) => {
    const clean = word.innerText.toLowerCase().replace(/[^a-z]/gi, "");

    if (clean === "qualirosa" || clean === "")
      word.classList.add("purple");

    if (clean === "bouquet" || clean === "bouquets")
      word.classList.add("rose");

    if (clean === "trust" || clean === "")
      word.classList.add("indigo");

    if (clean === "quality")
      word.classList.add("gold");

    if (clean === "connection")
      word.classList.add("coral");

    if (["freshness", "natural", "natures"].includes(clean))
      word.classList.add("green");

    if (["worldclass", "flowers", "elegance"].includes(clean))
      word.classList.add("yellow");

    if (clean === "interactivity")
      word.classList.add("pink");
  });

  gsap.from(text.words, {
    opacity: 0,
    y: 30,
    scale: 1,
    duration: 2,
    ease: "power2.out",
    stagger: 0.08,
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      end: "bottom top",
      scrub: 1.5
    }
  });
});
gsap.to(".revealer-1", {
  x: -300,
  duration: 1,
  scrollTrigger: {
    trigger: ".section.pinned",
    start: "top center",
    end: "bottom center",
    scrub: true
  }
});

gsap.to(".revealer-2", {
  x: 300,
  duration: 1,
  scrollTrigger: {
    trigger: ".section.pinned",
    start: "top center",
    end: "bottom center",
    scrub: true
  }
});


const time = gsap.timeline({
  defaults: { duration: 3, ease: "power2.out" },
  scrollTrigger: {
    trigger: ".cross-revealer",
    start: "top 80%",
    endTrigger: ".overlay",
    end: "bottom top",
    pin: true,
    scrub: true,
    pinSpacing: true,
  }
})

const cards = gsap.utils.toArray(".roll-card");
  const introCard = cards[0];

  const titles = gsap.utils.toArray(".roll-card-title .roll-h1");

  titles.forEach((el) => {
    const split = new SplitType(el, {
      types: "chars",
      tagName: "div"
    });

    split.chars.forEach((char) => {
      char.innerHTML = `<span>${char.textContent}</span>`;
      char.classList.add("roll-char");
    });
  });

  const cardImgWrapper = introCard.querySelector(".roll-card-img");
  const cardImage = introCard.querySelector(".roll-card-img img");

  if (!cardImgWrapper || !cardImage) return;

  gsap.set(cardImgWrapper, {
    scale: 0.5,
    borderRadius: "400px",
  });

  gsap.to(cardImage, {
    scale: 1.5,
  });

  function animateContentIn(titles, descriptions) {
    gsap.to(titles, { x: "0%", duration: 0.5, ease: "power4.out" });
    gsap.to(descriptions, {
      duration: 0.75,
      x: 0,
      delay: 0.1,
      ease: "power4.out",
    });
  }

  function animateContentOut(titles, descriptions) {
    gsap.to(titles, {
      x: "100%",
      duration: 0.75,
      ease: "power4.out",
    });
    gsap.to(descriptions, {
      duration: 0.5,
      x: "40px",
      opacity: 0,
      delay: 0.1,
      ease: "power4.out",
    });
  }

  const marquee = introCard.querySelector(".roll-card-marquee .roll-marquee");
  const titleChars = introCard.querySelectorAll(".roll-char span");
  const description = introCard.querySelector(".roll-card-description");

  ScrollTrigger.create({
    trigger: introCard,
    start: "top top",
    end: "+=300vh",
    onUpdate: (self) => {
      const progress = self.progress;
      const imgScale = 0.5 + progress * 0.5;
      const borderRadius = 400 - progress * 375;
      const innerImagescale = 1.5 - progress * 0.5;

      gsap.set(cardImgWrapper, {
        scale: imgScale,
        borderRadius: borderRadius + "px",
      });

      gsap.set(cardImage, {
        scale: innerImagescale,
      });

      if (imgScale >= 0.5 && imgScale <= 0.75) {
        const fadeProgress = (imgScale - 0.5) / (0.75 - 0.5);
        gsap.set(marquee, { opacity: 1 - fadeProgress });
      } else if (imgScale < 0.5) {
        gsap.set(marquee, { opacity: 1 });
      } else if (imgScale > 0.75) {
        gsap.set(marquee, { opacity: 0 });
      }

      if (progress >= 0.8 && !introCard.contentRevealed) {
        introCard.contentRevealed = true;
        animateContentIn(titleChars, description);
      }
      if (progress < 0.8 && introCard.contentRevealed) {
        introCard.contentRevealed = false;
        animateContentOut(titleChars, description);
      }
    },
  });

  cards.forEach((card, index) => {
    const isLastCard = index === cards.length - 1;
    ScrollTrigger.create({
      trigger: card,
      start: "top top",
      end: isLastCard ? "+=100vh" : "top top",
      pin: true,
      pinSpacing: isLastCard,
      ...(isLastCard ? {} : { endTrigger: cards[cards.length - 1] }),
    });
  });

  cards.forEach((card, index) => {
    if (index < cards.length - 1) {
      const currentCardImg = card.querySelectorAll(".roll-card-img");
      const nextCard = cards[index + 1];

      ScrollTrigger.create({
        trigger: nextCard,
        start: "top bottom",
        end: "top top",
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(currentCardImg, {
            scale: 1 - progress * 0.25,
            opacity: 1 - progress,
          });
        },
      });
    }
  });

  cards.forEach((card, index) => {
    if (index > 0) {
      const cardImg = card.querySelector(".roll-card-img img");
      const imgContainer = card.querySelectorAll(".roll-card-img");
      if (!cardImg || !imgContainer) return;

      ScrollTrigger.create({
        trigger: card,
        start: "top bottom",
        end: "top top",
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(cardImg, { scale: 2 - progress });
          gsap.set(imgContainer, {
            borderRadius: 150 - progress * 100 + "px",
          });
        },
      });
    }
  });

  cards.forEach((card, index) => {
    if (index === 0) return;
    const cardDescription = card.querySelector(".roll-card-description");
    const cardTitleChars = card.querySelectorAll(".roll-char span");
    ScrollTrigger.create({
      trigger: card,
      start: "top top",
      onEnter: () => animateContentIn(cardTitleChars, cardDescription),
      onLeaveBack: () => animateContentOut(cardTitleChars, cardDescription),
    });
  });

  function setupMarqueeAnimation() {
    const marquee = document.querySelector(".roll-card-marquee .roll-marquee");
    if (!marquee) return;

    marquee.innerHTML += marquee.innerHTML;

    const marqueeWidth = marquee.scrollWidth / 2;

    gsap.to(marquee, {
      x: -marqueeWidth,
      duration: 30,
      ease: "none",
      repeat: -1,
    });



    const card = document.querySelector(".partner-carousel-wrapper .partner-carousel");
    if (!card) return;

    card.innerHTML += card.innerHTML;

    const cardWidth = card.scrollWidth / 2;

    gsap.to(card, {
      x: -cardWidth,
      duration: 70,
      ease: "none",
      repeat: -1,
    });
  }

  setupMarqueeAnimation();


})



