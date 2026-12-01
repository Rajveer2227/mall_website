"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type Outlet, outletHref, hoursOf, waOf } from "@/content/outlets";
import Photo, { hasPhoto } from "./Photo";
import OpenStatus from "./OpenStatus";
import { Phone, WhatsApp } from "./Icons";
import s from "./OutletCard.module.css";

const floorName = (f: string) => (f === "G" ? "Ground" : f);

/** Directory card: hovering flips through the outlet's gallery, like browsing a shop window. */
export default function OutletCard({ o, sizes = "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw", ratio = "4 / 5" }: { o: Outlet; sizes?: string; ratio?: string }) {
  // the card is portrait, so it opens on shot 4 (the set's 4:5 photo) when there is one
  const order = hasPhoto(`${o.slug}_4`) ? [4, 1, 2, 3, 5] : [1, 2, 3, 4, 5];
  const shots = order.map((n) => `${o.slug}_${n}`).filter((n, i) => i === 0 || hasPhoto(n));
  const [i, setI] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  const start = () => {
    if (shots.length < 2) return;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setI((x) => (x + 1) % shots.length), 900);
  };
  const stop = () => { window.clearInterval(timer.current); setI(0); };
  useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <article className={s.card} onMouseEnter={start} onMouseLeave={stop}>
      <Link href={outletHref(o)} className={s.media} aria-label={`${o.name}, ${o.label}`}>
        {shots.map((n, k) => (
          <div key={n} className={s.shot} data-on={k === i}>
            <Photo name={n} alt={`${o.name} at Kronic City`} ratio={ratio} sizes={sizes} label={o.name} />
          </div>
        ))}
        {shots.length > 1 && (
          <span className={s.ticks} aria-hidden="true">
            {shots.map((n, k) => <i key={n} data-on={k === i} />)}
          </span>
        )}
        {o.offer && <span className={s.offer}>Offer</span>}
      </Link>
      <div className={s.body}>
        <div className={s.row}>
          <h3 className={s.name}><Link href={outletHref(o)}>{o.name}</Link></h3>
          <span className={s.floor} title={`Floor ${floorName(o.floor)}`}>{o.floor}</span>
        </div>
        <p className={s.label}>{o.label}{o.price ? ` · ${o.price}` : ""}</p>
        <div className={s.foot}>
          <OpenStatus hours={hoursOf(o)} short className={s.status} />
          <span className={s.quick}>
            <a href={`tel:${o.phone.replace(/\s/g, "")}`} aria-label={`Call ${o.name}`}><Phone /></a>
            <a href={`https://wa.me/${waOf(o).replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${o.name}`}><WhatsApp /></a>
          </span>
        </div>
      </div>
    </article>
  );
}
