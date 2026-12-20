import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { LiveDirective } from '../directives/live';
import { SPEAKER_COPY } from '../core/seo/copy/tool-speaker';
import { SeoService } from '../core/seo/seo.service';

/** The same recipe as the app's SpeakerSynth: a square wave with a slow throb. */
const MODES = { water: { hz: 165, pulse: 18 }, dust: { hz: 200, pulse: 22 } } as const;
type Mode = keyof typeof MODES;

/**
 * Tool page: Speaker Cleaner — the template for feature and tool pages.
 *
 * Facts come from the app itself (SpeakerSynth.swift: 165 Hz water / 200 Hz dust,
 * 30-second sessions, a music check after) and the steps are the app's own copy.
 * The preview plays 3 seconds of the same tone as a generated WAV through an
 * <audio> element: on iPhone that plays even with the silent switch on, which
 * Web Audio does not.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-tool-speaker',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './tool-speaker.html',
})
export class ToolSpeakerComponent {
  readonly i18n = inject(I18n);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** The tool page's own App Store campaign link (web_speaker_<lang>). */
  readonly storeUrl = computed(() => storeUrlFor(`web_speaker_${this.i18n.lang()}`));
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly mode = signal<Mode>('water');
  readonly playing = signal(false);
  readonly failed = signal(false);
  readonly showBar = signal(false);
  private readonly wavs: Partial<Record<Mode, string>> = {};

  constructor() {
    inject(SeoService).registerCopy('tools/speaker-cleaner', SPEAKER_COPY);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const root = this.host.nativeElement;
      let past = false, end = false;
      const sync = () => this.showBar.set(past && !end);
      const a = new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); });
      const b = new IntersectionObserver(([e]) => { end = e.isIntersecting; sync(); });
      const hero = root.querySelector('.t-hero'), get = root.querySelector('#get');
      if (hero) a.observe(hero);
      if (get) b.observe(get);
      destroy.onDestroy(() => { a.disconnect(); b.disconnect(); Object.values(this.wavs).forEach((u) => u && URL.revokeObjectURL(u)); });
    });
  }

  preview(): void {
    if (this.playing()) return;
    const mode = this.mode();
    const url = (this.wavs[mode] ??= this.toneWav(MODES[mode].hz, MODES[mode].pulse));
    const audio = new Audio(url);
    audio.setAttribute('playsinline', '');
    this.failed.set(false);
    this.playing.set(true);
    audio.addEventListener('ended', () => this.playing.set(false), { once: true });
    audio.play().then(() => this.analytics.event('speaker_preview', { mode, outcome: 'played' })).catch(() => {
      // Usually the browser refusing sound (silent mode, a blocked autoplay policy).
      this.analytics.event('speaker_preview', { mode, outcome: 'failed' });
      this.playing.set(false);
      this.failed.set(true);
      setTimeout(() => this.failed.set(false), 2500);
    });
  }

  /** 3 s of band-limited square wave with an amplitude throb, fade in/out, 16-bit mono WAV. */
  private toneWav(hz: number, pulse: number, secs = 3, rate = 22050): string {
    const n = Math.floor(secs * rate), buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    const str = (o: number, t: string) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
    v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) {
      const t = i / rate;
      let sq = 0;
      for (let k = 1; k * hz < 4000; k += 2) sq += Math.sin(2 * Math.PI * k * hz * t) / k;
      const throb = Math.sin(2 * Math.PI * pulse * t) * 0.4 + 1;
      const env = Math.max(0, Math.min(1, t / 0.12, (secs - t) / 0.2));
      v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sq * (4 / Math.PI) * throb * 0.3 * env)) * 32767, true);
    }
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }
}
