import { useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "./ScrollStack.css";

export const ScrollStackItem = ({ children, itemClassName = "" }) => (
  <div className={`scroll-stack-card ${itemClassName}`}>{children}</div>
);

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete = () => {}
}) => {
  const scrollerRef = useRef(null);
  const lenisRef = useRef(null);
  const cardsRef = useRef([]);
  const lastTransformsRef = useRef(new Map());
  const animationRef = useRef(null);
  const stackDone = useRef(false);
  const isUpdating = useRef(false);

  /* ------------------ Helpers ------------------ */

  const calcProgress = (scroll, start, end) =>
    scroll <= start ? 0 : scroll >= end ? 1 : (scroll - start) / (end - start);

  const parsePx = (val, h) =>
    typeof val === "string" && val.includes("%")
      ? (parseFloat(val) / 100) * h
      : parseFloat(val);

  const getScrollData = () =>
    useWindowScroll
      ? { scrollTop: window.scrollY, height: window.innerHeight }
      : { scrollTop: scrollerRef.current.scrollTop, height: scrollerRef.current.clientHeight };

  const getOffset = el =>
    useWindowScroll
      ? el.getBoundingClientRect().top + window.scrollY
      : el.offsetTop;

  /* ------------------ Main Transform Logic ------------------ */

  const updateCards = useCallback(() => {
    if (!cardsRef.current.length || isUpdating.current) return;
    isUpdating.current = true;

    const { scrollTop, height } = getScrollData();
    const stackPos = parsePx(stackPosition, height);
    const scaleEnd = parsePx(scaleEndPosition, height);

    const endEl = useWindowScroll
      ? document.querySelector(".scroll-stack-end")
      : scrollerRef.current?.querySelector(".scroll-stack-end");

    const endOffset = endEl ? getOffset(endEl) : 0;

    cardsRef.current.forEach((card, i) => {
      const cardTop = getOffset(card);

      const triggerStart = cardTop - stackPos - itemStackDistance * i;
      const triggerEnd = cardTop - scaleEnd;

      const pinEnd = endOffset - height / 2;

      const p = calcProgress(scrollTop, triggerStart, triggerEnd);

      const finalScale = 1 - p * (1 - (baseScale + i * itemScale));
      const rotation = rotationAmount ? i * rotationAmount * p : 0;

      let blur = 0;
      if (blurAmount) {
        const topIndex = cardsRef.current.findIndex((c, idx) => {
          const start = getOffset(c) - stackPos - itemStackDistance * idx;
          return scrollTop < start;
        });
        const active = topIndex === -1 ? cardsRef.current.length - 1 : topIndex - 1;
        blur = Math.max(0, (active - i) * blurAmount);
      }

      // Y Translate
      let translateY = 0;
      const pinStart = triggerStart;
      if (scrollTop >= pinStart) {
        translateY = Math.min(
          scrollTop - cardTop + stackPos + itemStackDistance * i,
          pinEnd - cardTop + stackPos + itemStackDistance * i
        );
      }

      const t = { y: translateY, s: finalScale, r: rotation, b: blur };
      const prev = lastTransformsRef.current.get(i);

      if (!prev || Math.abs(prev.y - t.y) > 0.1 || Math.abs(prev.s - t.s) > 0.001) {
        card.style.transform = `translate3d(0,${t.y}px,0) scale(${t.s}) rotate(${t.r}deg)`;
        card.style.filter = blur ? `blur(${t.b}px)` : "";
        lastTransformsRef.current.set(i, t);
      }

      if (i === cardsRef.current.length - 1) {
        const inView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (inView && !stackDone.current) {
          stackDone.current = true;
          onStackComplete();
        } else if (!inView && stackDone.current) {
          stackDone.current = false;
        }
      }
    });

    isUpdating.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete
  ]);

  /* ------------------ Scroll Engine (Lenis) ------------------ */

  const initLenis = useCallback(() => {
    const scroller = scrollerRef.current;
    const opts = useWindowScroll
      ? {}
      : { wrapper: scroller, content: scroller.querySelector(".scroll-stack-inner") };

    const lenis = new Lenis({
      ...opts,
      duration: 1.1,
      easing: t => 1 - Math.pow(2, -10 * t),
      smoothWheel: true,
      syncTouch: true
    });

    lenis.on("scroll", updateCards);
    lenisRef.current = lenis;

    const loop = t => {
      lenis.raf(t);
      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);
  }, [updateCards, useWindowScroll]);

  /* ------------------ Init ------------------ */

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller && !useWindowScroll) return;

    cardsRef.current = Array.from(
      useWindowScroll
        ? document.querySelectorAll(".scroll-stack-card")
        : scroller.querySelectorAll(".scroll-stack-card")
    );

    cardsRef.current.forEach((c, i) => {
      if (i < cardsRef.current.length - 1) c.style.marginBottom = `${itemDistance}px`;
      c.style.willChange = "transform,filter";
      c.style.transformOrigin = "top center";
    });

    initLenis();
    updateCards();

    return () => {
      cancelAnimationFrame(animationRef.current);
      lenisRef.current?.destroy();
      lastTransformsRef.current.clear();
      cardsRef.current = [];
    };
  }, [initLenis, updateCards, itemDistance, useWindowScroll]);

  return (
    <div className={`scroll-stack-scroller ${className}`} ref={scrollerRef}>
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
