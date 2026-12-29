"use client";

import { useEffect, useRef, useState } from "react";

import { ExternalLink } from "@/components/ExternalLink";
import { EVENTS, STORY, VENUE, VENUE_MAP } from "@/data/invitation";
import { DEFAULT_INVITATION, buildCalendar, formatDate, parseInvitation, shiftDate } from "@/lib/invitation";

import { BlobImage } from "./BlobImage";
import { Countdown } from "./Countdown";
import { InvitationEditor } from "./InvitationEditor";
import { MediaEditor } from "./MediaEditor";
import { Bride, Groom } from "./Portraits";
import { ReplyForm } from "./ReplyForm";
import { ControlIcon, Jasmine, Petals, Pinisi, Wave } from "./Scenery";
import { useMusic } from "./use-music";
import { useOwnMedia } from "./use-own-media";
import styles from "./invitation.module.css";

function Names({ first, second }: { first: string; second: string }) {
  return <>{first} <span>&amp;</span>&nbsp;{second}</>;
}

export function Invitation() {
  const [invitation, setInvitation] = useState(DEFAULT_INVITATION);
  const [isOpen, setIsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isStill, setIsStill] = useState(false);
  const music = useMusic();
  const { media, isLoaded, isRemembered, update } = useOwnMedia();
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setInvitation(parseInvitation(location.search, new Date()));
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isOpen) titleRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const track = media.song ?? invitation.song;

  function handleOpen() {
    setIsOpen(true);
    void music.play(track);
  }

  function handleSaveDate() {
    const file = new Blob([buildCalendar(invitation, new Date())], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "undangan.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const { first, second, date, guest, theme, song } = invitation;

  return (
    <div className={styles.root} data-terbuka={isOpen} data-warna={theme} data-diam={isStill}>
      <section className={styles.cover} inert={isOpen} aria-label="Sampul undangan">
        <div className={styles.door} />
        <div className={styles.door} />
        <div className={styles.panel}>
          <Jasmine className={styles.crest} />
          <p>Undangan pernikahan</p>
          <p className={styles.coverNames}><Names first={first} second={second} /></p>
          <p>Kepada Yth.<br /><strong>{guest || "Bapak/Ibu/Saudara/i"}</strong></p>
          <button type="button" disabled={isReady && !isLoaded} onClick={handleOpen}>Buka undangan</button>
          <p className={styles.hint}>Musik akan diputar</p>
        </div>
      </section>

      <main className={styles.content} inert={isReady && !isOpen}>
        <section className={styles.opening}>
          <div className={styles.greeting}>
            <p>Dengan senang hati kami mengundang Anda ke pernikahan</p>
            <h1 ref={titleRef} tabIndex={-1}><Names first={first} second={second} /></h1>
            <p className={styles.date}>{formatDate(date)}</p>
          </div>
          <div className={styles.sea}>
            <div className={styles.sun} />
            <Pinisi className={styles.boat} />
            <Wave className={styles.wave} />
            <Wave className={styles.wave} />
            <Countdown date={date} />
          </div>
          <Petals />
        </section>

        <section className={styles.couple} aria-label="Mempelai">
          <figure data-muncul>
            <div className={styles.arch}>
              {media.groom ? <BlobImage className={styles.photo} blob={media.groom} alt={`Foto ${first}`} /> : <Groom />}
            </div>
            <figcaption><strong>{first}</strong>Putra Bapak Contoh dan Ibu Contoh</figcaption>
          </figure>
          <Jasmine className={styles.between} />
          <figure data-muncul>
            <div className={styles.arch}>
              {media.bride ? <BlobImage className={styles.photo} blob={media.bride} alt={`Foto ${second}`} /> : <Bride />}
            </div>
            <figcaption><strong>{second}</strong>Putri Bapak Contoh dan Ibu Contoh</figcaption>
          </figure>
        </section>

        <section className={styles.events} aria-labelledby="judul-acara">
          <h2 id="judul-acara">Acara</h2>
          <ul>
            {EVENTS.map(({ name, dayOffset, time, text }) => (
              <li key={name} data-muncul>
                <h3>{name}</h3>
                <p><strong>{formatDate(shiftDate(date, dayOffset))}</strong><br />{time}</p>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.venue}>{VENUE}</p>
          <div className={styles.eventActions}>
            <button type="button" onClick={handleSaveDate}>Simpan ke kalender</button>
            <ExternalLink href={VENUE_MAP}>Buka peta</ExternalLink>
          </div>
        </section>

        <section className={styles.story} aria-labelledby="judul-cerita">
          <h2 id="judul-cerita">Cerita kami</h2>
          <div className={styles.route}>
            <Pinisi className={styles.routeBoat} />
            <ol>
              {STORY.map(({ title, text }) => (
                <li key={title} data-muncul><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {media.gallery.length > 0 && (
          <section className={styles.gallery} aria-labelledby="judul-galeri">
            <h2 id="judul-galeri">Galeri</h2>
            <ul>
              {media.gallery.map(({ id, blob }, index) => (
                <li key={id}><BlobImage blob={blob} alt={`Foto galeri ${index + 1}`} /></li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.confirm} aria-labelledby="judul-hadir">
          <div className={styles.card}>
            <h2 id="judul-hadir">Konfirmasi kehadiran</h2>
            <ReplyForm invitation={invitation} />
          </div>
        </section>

        <section className={styles.closing} aria-label="Penutup">
          <Jasmine className={styles.crest} />
          <p>Kehadiran dan doa Anda berarti bagi kami. Terima kasih.</p>
          <p className={styles.coverNames}><Names first={first} second={second} /></p>
        </section>
      </main>

      {isOpen && (
        <InvitationEditor
          value={invitation}
          onChange={setInvitation}
          controls={
            <div className={styles.controls}>
              <button type="button" aria-label="Musik" aria-pressed={music.isPlaying} onClick={() => void (music.isPlaying ? music.pause() : music.play(track))}>
                <ControlIcon name={music.isPlaying ? "music" : "muted"} />
              </button>
              <button type="button" aria-label="Jeda gerak" aria-pressed={isStill} onClick={() => setIsStill(!isStill)}>
                <ControlIcon name={isStill ? "resume" : "pause"} />
              </button>
            </div>
          }
        >
          <MediaEditor
            song={song}
            onSongChange={(next) => setInvitation((current) => ({ ...current, song: next }))}
            media={media}
            isRemembered={isRemembered}
            onMediaChange={update}
            onPlay={music.play}
          />
        </InvitationEditor>
      )}
    </div>
  );
}
