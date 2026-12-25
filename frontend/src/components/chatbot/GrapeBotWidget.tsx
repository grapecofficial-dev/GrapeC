"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Home,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { GrapeBotCharacter, type BotMood } from "@/components/chatbot/GrapeBotCharacter";
import {
  CHAT_TREE,
  getAgentWhatsAppUrl,
  type ChatOption,
} from "@/components/chatbot/chatbotData";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/site";

interface ChatEntry {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: ChatOption[];
}

function getBotSizePx(): number {
  if (typeof window === "undefined") return 96;
  if (window.innerWidth < 420) return 64;
  if (window.innerWidth < 640) return 72;
  if (window.innerWidth < 1024) return 80;
  return 96;
}

function spawnClickRipple(x: number, y: number) {
  const ring = document.createElement("div");
  ring.className = "gc-click-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  document.body.appendChild(ring);
  window.setTimeout(() => ring.remove(), 540);
}

/**
 * Interactive GrapeC mascot + Tree-Based Quick Reply & WhatsApp Agent Chat.
 * - No permanent floating pill launcher — tapping GrapeC itself opens the chat!
 * - Sleeps at bottom-left on entry -> wakes with "Hello!" -> invites "Need help? Click me!"
 * - Walks along bottom edge while scrolling
 * - Intercepts button/link clicks: booster-dashes to target FIRST, taps it, THEN navigates!
 * - Calm drag flies upright cleanly; harsh/fast shake spins and triggers orbiting cartoon dizzy stars!
 * - Performs cute idle behaviors (peek, dance, stretch, wave, nap) while visitor is silent
 * - Waves "Bye!" on exit intent or tab switch
 */
export function GrapeBotWidget() {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [mood, setMood] = useState<BotMood>("sleep");
  const [pos, setPos] = useState({ x: 18, y: 0 }); // y <= 0 moves up from bottom edge
  const [facingLeft, setFacingLeft] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [bubble, setBubble] = useState<string | null>("Zzz…");
  const [isDragging, setIsDragging] = useState(false);
  const [isDashing, setIsDashing] = useState(false);

  const awakeRef = useRef(false);
  const chatOpenRef = useRef(false);
  const lastScrollY = useRef(0);
  const lastActivityRef = useRef(Date.now());
  const posXRef = useRef(18);
  const isDashingRef = useRef(false);
  const bypassClickRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const idleCycleIdxRef = useRef(0);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    lastDx: 0,
    originX: 18,
    originY: 0,
    travel: 0,
    harshEnergy: 0,
    spinAccum: 0,
  });

  /* ---------------- TREE CHATBOT PANEL STATE ---------------- */
  const [chatOpen, setChatOpen] = useState(false);
  const [nodeStack, setNodeStack] = useState<string[]>(["root"]);
  const [history, setHistory] = useState<ChatEntry[]>([
    { id: "init-0", sender: "bot", text: CHAT_TREE.root.messages[0] },
    {
      id: "init-1",
      sender: "bot",
      text: CHAT_TREE.root.messages[1],
      options: CHAT_TREE.root.options,
    },
  ]);
  const chatBodyRef = useRef<HTMLDivElement>(null);

  const currentNodeId = nodeStack[nodeStack.length - 1];
  const currentNode = CHAT_TREE[currentNodeId] || CHAT_TREE.root;

  useEffect(() => {
    posXRef.current = pos.x;
  }, [pos.x]);

  useEffect(() => {
    chatOpenRef.current = chatOpen;
  }, [chatOpen]);

  const showBubble = useCallback((text: string | null, durationMs = 3000) => {
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    setBubble(text);
    if (text && durationMs > 0) {
      bubbleTimerRef.current = window.setTimeout(() => setBubble(null), durationMs);
    }
  }, []);

  const scheduleIdle = useCallback((delayMs = 1100) => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      if (!dragRef.current.active && !isDashingRef.current) {
        setMood("idle");
        setRotation(0);
      }
    }, delayMs);
  }, []);

  const wakeUp = useCallback(() => {
    lastActivityRef.current = Date.now();
    if (awakeRef.current) return;
    awakeRef.current = true;
    setMood("wake");
    showBubble("Hello! I'm GrapeC!", 2200);
    // Invite visitor to tap GrapeC right after saying Hello
    window.setTimeout(() => {
      if (awakeRef.current && !chatOpenRef.current && !dragRef.current.active) {
        setMood("wave");
        showBubble("Need help? Click me!", 5200);
        scheduleIdle(2800);
      }
    }, 2350);
  }, [scheduleIdle, showBubble]);

  /* ---------------- MOUNT & PRELOADER SYNC ---------------- */
  useEffect(() => {
    setMounted(true);
    lastScrollY.current = window.scrollY;

    const handlePreloaderDone = () => {
      setMood("sleep");
      showBubble("Zzz… scroll or tap!", 0);
    };

    window.addEventListener("grapec:preloader-done", handlePreloaderDone);
    return () => {
      window.removeEventListener("grapec:preloader-done", handlePreloaderDone);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      // Also skip if actionTimerRef is no longer needed
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, [showBubble]);

  /* ---------------- WAKE + SCROLL-WALK ACROSS VIEWPORT ---------------- */
  useEffect(() => {
    if (!mounted) return;

    const onScroll = () => {
      lastActivityRef.current = Date.now();
      if (dragRef.current.active || isDashingRef.current) return;
      if (!awakeRef.current) {
        wakeUp();
        lastScrollY.current = window.scrollY;
        return;
      }

      const botSize = getBotSizePx();
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const travelWidth = Math.max(window.innerWidth - botSize - 32, 40);
      const targetX = 16 + ratio * travelWidth;

      const delta = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      if (Math.abs(delta) < 1) return;

      setFacingLeft(delta < 0);
      setPos({ x: targetX, y: 0 });
      setMood("walk");
      scheduleIdle(520);
    };

    const onPointerActivity = () => {
      lastActivityRef.current = Date.now();
      if (!awakeRef.current) wakeUp();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerActivity, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointerActivity);
    };
  }, [mounted, scheduleIdle, wakeUp]);

  /* ---------------- SILENT-VISITOR AUTONOMOUS ANIMATIONS ---------------- */
  useEffect(() => {
    if (!mounted) return;

    const interval = window.setInterval(() => {
      if (!awakeRef.current || chatOpenRef.current || dragRef.current.active || isDashingRef.current) {
        return;
      }
      const silentMs = Date.now() - lastActivityRef.current;
      if (silentMs < 6500) return;

      if (silentMs > 30000) {
        // Long silence -> peaceful nap
        awakeRef.current = false;
        setMood("sleep");
        setRotation(0);
        showBubble("Zzz… tap to wake me", 0);
        return;
      }

      const acts: Array<{ mood: BotMood; text: string; hold: number }> = [
        { mood: "peek", text: "Looking around?", hold: 2400 },
        { mood: "dance", text: "♪ Crafting cool stuff!", hold: 2600 },
        { mood: "stretch", text: "Need a site or AI bot?", hold: 2400 },
        { mood: "wave", text: "Need help? Click me!", hold: 3400 },
      ];
      const next = acts[idleCycleIdxRef.current % acts.length];
      idleCycleIdxRef.current += 1;
      setMood(next.mood);
      showBubble(next.text, next.hold);
      scheduleIdle(next.hold);
    }, 6800);

    return () => window.clearInterval(interval);
  }, [mounted, scheduleIdle, showBubble]);

  /* ---------------- INTERCEPT CLICKS: BOOSTER DASH -> CLICK -> NAVIGATE ---------------- */
  useEffect(() => {
    if (!mounted) return;

    const onGlobalClickCapture = (e: MouseEvent) => {
      if (bypassClickRef.current || !e.isTrusted) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-grapebot]")) return;

      // Don't delay form controls or submit buttons
      if (target.closest("input, textarea, select, label")) return;

      const clickable = target.closest("a, button") as HTMLElement | null;
      if (!clickable) {
        if (!awakeRef.current) wakeUp();
        return;
      }

      // Skip form submits so HTML5 validation behaves naturally
      if (
        clickable.tagName === "BUTTON" &&
        ((clickable as HTMLButtonElement).type === "submit" || clickable.closest("form"))
      ) {
        return;
      }

      // Never block if already dashing — let the click execute directly!
      if (isDashingRef.current) return;

      // Capture destination immediately (before any dropdown/menu closes!)
      const anchor = clickable.tagName === "A" ? (clickable as HTMLAnchorElement) : null;
      const rawHref = anchor?.getAttribute("href") || "";
      const fullHref = anchor?.href || "";
      const anchorTarget = anchor?.target || "";
      if (rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

      const isInternalLink =
        Boolean(anchor && rawHref) &&
        !anchorTarget &&
        rawHref.startsWith("/") &&
        !rawHref.startsWith("//");
      const isHashLink = Boolean(anchor && rawHref.startsWith("#"));
      const isExternalLink = Boolean(anchor && rawHref && !isInternalLink && !isHashLink);

      // Intercept! Dash GrapeC FIRST, tap the button with ripple, THEN reliably navigate/click!
      e.preventDefault();
      e.stopPropagation();

      lastActivityRef.current = Date.now();
      if (!awakeRef.current) awakeRef.current = true;

      const rect = clickable.getBoundingClientRect();
      const clickX = rect.left + rect.width / 2;
      const clickY = rect.top + rect.height / 2;
      const botSize = getBotSizePx();

      const dashX = Math.min(
        Math.max(clickX - botSize / 2, 12),
        window.innerWidth - botSize - 12
      );
      const dashY = Math.min(
        Math.max(rect.bottom - window.innerHeight + 14, -(window.innerHeight - botSize - 18)),
        0
      );

      setFacingLeft(dashX < posXRef.current);
      isDashingRef.current = true;
      setIsDashing(true);
      setRotation(0);
      setMood("boost");
      setPos({ x: dashX, y: dashY });
      showBubble("On my way!", 520);

      // Start prefetching internal destination immediately in parallel with the dash!
      if (isInternalLink) {
        try {
          router.prefetch(rawHref);
        } catch {
          /* ignore prefetch errors */
        }
      }

      // Snappy ~0.34s jetpack dash -> ripple -> execute immediately (always < 1s!)
      window.setTimeout(() => {
        try {
          spawnClickRipple(clickX, clickY);

          if (isInternalLink) {
            router.push(rawHref);
          } else if (isHashLink) {
            const hashEl = rawHref.length > 1 ? document.querySelector(rawHref) : null;
            if (hashEl) {
              hashEl.scrollIntoView({ behavior: "smooth" });
            } else {
              window.location.hash = rawHref;
            }
          } else if (isExternalLink) {
            if (anchorTarget === "_blank") {
              window.open(fullHref, "_blank", "noopener,noreferrer");
            } else {
              window.location.assign(fullHref);
            }
          } else if (clickable.isConnected) {
            bypassClickRef.current = true;
            try {
              clickable.click();
            } finally {
              window.setTimeout(() => {
                bypassClickRef.current = false;
              }, 60);
            }
          }
        } catch {
          if (isInternalLink && fullHref) {
            window.location.assign(fullHref);
          }
        } finally {
          // Settle GrapeC back down briskly onto the bottom edge
          setMood("wave");
          window.setTimeout(() => {
            setPos({
              x: Math.min(dashX, window.innerWidth - botSize - 18),
              y: 0,
            });
            isDashingRef.current = false;
            setIsDashing(false);
            scheduleIdle(650);
          }, 160);
        }
      }, 340);
    };

    document.addEventListener("click", onGlobalClickCapture, true);
    return () => document.removeEventListener("click", onGlobalClickCapture, true);
  }, [mounted, router, scheduleIdle, showBubble, wakeUp]);

  /* ---------------- EXIT / TAB-LEAVE "BYE!" ---------------- */
  useEffect(() => {
    if (!mounted) return;

    const triggerBye = () => {
      if (!awakeRef.current) return;
      setMood("bye");
      showBubble("Bye! See you soon!", 3200);
      scheduleIdle(3200);
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 4) triggerBye();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") triggerBye();
    };

    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mounted, scheduleIdle, showBubble]);

  /* ---------------- AUTO-SCROLL CHAT PANEL ---------------- */
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [history, chatOpen]);

  /* ---------------- DRAG (FLY UPRIGHT) vs HARSH SHAKE (ROTATE + DIZZY STARS!) ---------------- */
  const handleBotPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    lastActivityRef.current = Date.now();
    if (!awakeRef.current) awakeRef.current = true;
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      lastDx: 0,
      originX: pos.x,
      originY: pos.y,
      travel: 0,
      harshEnergy: 0,
      spinAccum: 0,
    };
    setIsDragging(true);
    setMood("boost");
    showBubble("Wheee!", 0);
  };

  const handleBotPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dt = Math.max(now - dragRef.current.lastT, 8);
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.lastT = now;

    const stepDist = Math.hypot(dx, dy);
    const speed = stepDist / dt; // px per ms
    const reversedX =
      Math.abs(dx) > 4 &&
      Math.abs(dragRef.current.lastDx) > 4 &&
      Math.sign(dx) !== Math.sign(dragRef.current.lastDx);
    dragRef.current.lastDx = dx;
    dragRef.current.travel += stepDist;

    // Gentle drag flies upright; ONLY harsh/fast whips or rapid shakes trigger rotation + dizzy!
    if (speed > 1.25 || (reversedX && speed > 0.6)) {
      dragRef.current.harshEnergy += speed * 28 + (reversedX ? 45 : 0);
      dragRef.current.spinAccum += dx * 2.6;
      setRotation(dragRef.current.spinAccum);
      setMood("dizzy");
    } else if (dragRef.current.harshEnergy < 90) {
      // Smooth upright flying with subtle directional lean (max ±8 deg)
      const tilt = Math.max(Math.min(dx * 0.45, 8), -8);
      setRotation(tilt);
      setMood("boost");
    }

    const botSize = getBotSizePx();
    const nextX = Math.min(
      Math.max(dragRef.current.originX + (e.clientX - dragRef.current.startX), 8),
      window.innerWidth - botSize - 8
    );
    const nextY = Math.min(
      Math.max(
        dragRef.current.originY + (e.clientY - dragRef.current.startY),
        -(window.innerHeight - botSize - 16)
      ),
      0
    );
    setPos({ x: nextX, y: nextY });
  };

  const handleBotPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    const { travel, harshEnergy } = dragRef.current;
    dragRef.current.active = false;
    setIsDragging(false);
    setRotation(0);

    // Quick tap on GrapeC itself -> open / toggle the chat assistant!
    if (travel < 10) {
      setChatOpen((prev) => {
        const nextOpen = !prev;
        if (nextOpen) {
          setMood("wave");
          showBubble(null, 0);
        } else {
          setMood("idle");
          showBubble("Need help? Click me!", 2600);
        }
        return nextOpen;
      });
      scheduleIdle(1800);
      return;
    }

    // Settle back onto the floor edge
    setPos((prev) => ({ x: prev.x, y: 0 }));

    if (harshEnergy >= 130) {
      setMood("dizzy");
      showBubble("Whoa… so dizzy!", 3200);
      scheduleIdle(3200);
    } else {
      setMood("idle");
      showBubble("Nice flying! Click me for help", 2400);
    }
  };

  /* ---------------- TREE CHATBOT HANDLERS ---------------- */
  const pushNode = (nodeId: string, userLabel: string) => {
    const next = CHAT_TREE[nodeId];
    if (!next) return;
    setNodeStack((prev) => [...prev, nodeId]);
    setHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: userLabel },
      ...next.messages.map((text, idx) => ({
        id: `b-${Date.now()}-${idx}`,
        sender: "bot" as const,
        text,
        options: idx === next.messages.length - 1 ? next.options : undefined,
      })),
    ]);
  };

  const handleOption = (opt: ChatOption) => {
    if (opt.whatsappText) {
      window.open(buildWhatsAppUrl(opt.whatsappText), "_blank", "noopener,noreferrer");
      return;
    }
    if (opt.nextId) {
      pushNode(opt.nextId, opt.label);
    }
  };

  const handleGoBack = () => {
    if (nodeStack.length <= 1) return;
    const updated = nodeStack.slice(0, -1);
    const targetId = updated[updated.length - 1];
    const targetNode = CHAT_TREE[targetId] || CHAT_TREE.root;
    setNodeStack(updated);
    setHistory((prev) => [
      ...prev,
      ...targetNode.messages.slice(-1).map((text) => ({
        id: `back-${Date.now()}`,
        sender: "bot" as const,
        text,
        options: targetNode.options,
      })),
    ]);
  };

  const handleReset = () => {
    setNodeStack(["root"]);
    setHistory([
      { id: `r0-${Date.now()}`, sender: "bot", text: CHAT_TREE.root.messages[0] },
      {
        id: `r1-${Date.now()}`,
        sender: "bot",
        text: CHAT_TREE.root.messages[1],
        options: CHAT_TREE.root.options,
      },
    ]);
  };

  if (!mounted) return null;

  return (
    <div data-grapebot="true">
      {/* =================================================================
          1. ROAMING INTERACTIVE GRAPEC MASCOT (CLICK IT TO OPEN CHAT!)
          ================================================================= */}
      <div
        role="button"
        tabIndex={0}
        aria-label="GrapeC assistant — tap to open chat, drag to fly, shake fast for dizzy stars"
        aria-expanded={chatOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setChatOpen((prev) => !prev);
            wakeUp();
          }
        }}
        onPointerDown={handleBotPointerDown}
        onPointerMove={handleBotPointerMove}
        onPointerUp={handleBotPointerUp}
        onPointerCancel={handleBotPointerUp}
        className="fixed bottom-2 left-0 z-50 cursor-grab select-none touch-none active:cursor-grabbing focus-visible:outline-none"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${rotation}deg)`,
          transition: isDragging
            ? "none"
            : isDashing
              ? "transform 0.3s cubic-bezier(0.22, 1.15, 0.36, 1)"
              : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <AnimatePresence>
          {bubble && !chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.92 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-white px-3 py-1 text-[11px] font-semibold text-plum shadow-[0_6px_18px_rgba(38,6,56,0.12)]"
            >
              {bubble}
            </motion.div>
          )}
        </AnimatePresence>

        <GrapeBotCharacter
          mood={mood}
          facingLeft={facingLeft}
          className="h-16 w-16 drop-shadow-[0_7px_12px_rgba(38,6,56,0.2)] min-[420px]:h-[72px] min-[420px]:w-[72px] sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        />
      </div>

      {/* =================================================================
          2. BOTTOM-RIGHT CHAT WINDOW (OPENED DIRECTLY BY TAPPING GRAPEC)
          ================================================================= */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            aria-label="GrapeC Quick Reply Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="fixed bottom-3 right-3 z-[55] flex h-[min(78dvh,520px)] w-[calc(100vw-24px)] max-w-[372px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_22px_56px_rgba(38,6,56,0.18)] sm:bottom-6 sm:right-6 sm:h-[min(74vh,520px)] sm:w-[372px]"
          >
            {/* Header with uploaded official mascot artwork */}
            <div className="flex items-center justify-between bg-plum px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-green bg-white">
                  <Image
                    src="/brand/grapebot-mascot.webp"
                    alt="GrapeC"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight text-white">GrapeC</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-lavender-deep/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-green" />
                    <span>Quick Replies · Live WhatsApp</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close GrapeC chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Dual Mode Bar: Quick Replies vs Connect Agent */}
            <div className="flex items-center gap-2 border-b border-border bg-lavender/65 px-3 py-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
              >
                <Sparkles className="h-3.5 w-3.5 text-purple" />
                <span>Quick Replies</span>
              </button>
              <a
                href={getAgentWhatsAppUrl(currentNode.topicLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-green-dark px-2.5 py-1.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-green"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Connect Agent</span>
              </a>
            </div>

            {/* Conversation Thread */}
            <div
              ref={chatBodyRef}
              className="flex-1 space-y-3 overflow-y-auto bg-neutral-soft/60 px-4 py-4"
            >
              {history.map((entry) => (
                <div key={entry.id} className={entry.sender === "user" ? "flex justify-end" : ""}>
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      entry.sender === "user"
                        ? "rounded-br-sm bg-purple text-white"
                        : "rounded-bl-sm border border-border bg-white text-plum shadow-[0_1px_4px_rgba(38,6,56,0.04)]"
                    }`}
                  >
                    {entry.text}
                  </div>

                  {entry.options && entry.id === history[history.length - 1]?.id && (
                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {entry.options.map((opt) =>
                        opt.href ? (
                          <Link
                            key={opt.label}
                            href={opt.href}
                            onClick={() => setChatOpen(false)}
                            className="inline-flex items-center justify-between rounded-lg border border-purple/25 bg-white px-3 py-2 text-left text-xs font-semibold text-purple transition-colors hover:bg-lavender"
                          >
                            <span>{opt.label}</span>
                            <span>→</span>
                          </Link>
                        ) : (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => handleOption(opt)}
                            className={`inline-flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                              opt.accent === "green"
                                ? "border-green-dark/25 bg-green-tint text-green-dark hover:bg-green hover:text-white"
                                : "border-border bg-white text-plum hover:border-purple hover:bg-lavender hover:text-purple"
                            }`}
                          >
                            <span>{opt.label}</span>
                            {opt.accent === "green" ? (
                              <MessageCircle className="h-3.5 w-3.5" />
                            ) : (
                              <span>→</span>
                            )}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-between border-t border-border bg-white px-3.5 py-2.5 text-[11.5px]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleGoBack}
                  disabled={nodeStack.length <= 1}
                  className="inline-flex items-center gap-1 font-semibold text-muted transition-colors hover:text-purple disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <span className="text-border">|</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 font-semibold text-muted transition-colors hover:text-purple"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Menu</span>
                </button>
              </div>
              <span className="font-mono text-[10px] text-muted">GrapeC</span>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
