import { type ReactElement, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import { type ShareMethod, trackShare } from '@/analytics';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { PAGE_PARAM } from './YearInReviewTome';

/** Where the picture says it came from. */
export const SHARE_SITE = 'killboard.returnofreckoning.com';

const KEY = 'pages:yearInReview.share';

type Picture =
  | { state: 'drawing' }
  | { state: 'failed' }
  | { state: 'ready'; blob: Blob; url: string };

type Sent = 'copied' | 'copyFailed' | null;

const canCopyImages = (): boolean =>
  typeof ClipboardItem !== 'undefined' &&
  typeof navigator.clipboard?.write === 'function';

/**
 * The share sheet, offered only on phones and tablets: on a computer
 * (Windows, for one) Discord in the sheet doesn't take the picture, and
 * copying it works better there.
 */
const shareableFile = (blob: Blob, name: string): File | null => {
  if (!globalThis.matchMedia?.('(pointer: coarse)').matches) return null;
  const file = new File([blob], name, { type: 'image/png' });
  return navigator.canShare?.({ files: [file] }) ? file : null;
};

/**
 * Shares the open spread of the tome as a picture: copied, to paste into
 * Discord; on a phone, through its share sheet, which lists Discord; or
 * downloaded.
 */
export const ShareSpread = ({
  caption,
  year,
}: {
  /** Written under the book, naming whose year it is. */
  caption: string;
  year: number;
}): ReactElement => {
  const { t } = useTranslation(['pages']);
  const [search] = useSearchParams();
  const [picture, setPicture] = useState<Picture | null>(null);
  const [sent, setSent] = useState<Sent>(null);
  const page = search.get(PAGE_PARAM) ?? 'title';
  const name = `tome-of-war-${year}-${page}.png`;
  const shared = (method: ShareMethod) =>
    trackShare(method, 'year_in_review', `${year}-${page}`);
  const file =
    picture?.state === 'ready' ? shareableFile(picture.blob, name) : null;

  const open = () => {
    const tome = document.querySelector<HTMLElement>('.tome');
    setSent(null);
    if (!tome) {
      setPicture({ state: 'failed' });
      return;
    }
    setPicture({ state: 'drawing' });
    // The capture is only fetched once someone shares, not with every page.
    import('./spreadImage')
      .then(({ spreadImage }) =>
        spreadImage(tome, `${caption} · ${SHARE_SITE}`),
      )
      .then((blob) =>
        setPicture({ state: 'ready', blob, url: URL.createObjectURL(blob) }),
      )
      .catch(() => setPicture({ state: 'failed' }));
  };
  const close = () => setPicture(null);

  // Lets the picture go once it is closed or replaced.
  const url = picture?.state === 'ready' ? picture.url : null;
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  useEffect(() => {
    if (!picture) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [picture]);

  const copy = async (blob: Blob) => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      setSent('copied');
      shared('clipboard');
    } catch {
      setSent('copyFailed');
    }
  };

  return (
    <>
      <button type="button" className="button" onClick={open}>
        {t(`${KEY}.button`)}
      </button>
      {picture && (
        <div className="modal is-active tome-share-modal">
          <button
            type="button"
            className="modal-background"
            aria-label={t(`${KEY}.close`)}
            onClick={close}
          />
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={t(`${KEY}.title`)}
          >
            <WarhammerPanel heading={t(`${KEY}.title`)} headingLevel="h3">
              {picture.state === 'drawing' && (
                <>
                  <p>{t(`${KEY}.drawing`)}</p>
                  <progress className="progress is-warning" />
                </>
              )}
              {picture.state === 'failed' && <p>{t(`${KEY}.failed`)}</p>}
              {picture.state === 'ready' && (
                <>
                  <img
                    className="tome-share-preview"
                    src={picture.url}
                    alt={t(`${KEY}.alt`, { caption })}
                  />
                  <div className="tome-share-actions">
                    {canCopyImages() && (
                      <button
                        type="button"
                        className="button"
                        onClick={() => void copy(picture.blob)}
                      >
                        {t(`${KEY}.copy`)}
                      </button>
                    )}
                    {file && (
                      <button
                        type="button"
                        className="button"
                        onClick={() => {
                          navigator
                            .share({ files: [file] })
                            .then(() => shared('share_sheet'))
                            .catch(() => undefined);
                        }}
                      >
                        {t(`${KEY}.share`)}
                      </button>
                    )}
                    <a
                      className="button"
                      href={picture.url}
                      download={name}
                      onClick={() => shared('download')}
                    >
                      {t(`${KEY}.download`)}
                    </a>
                    <button type="button" className="button" onClick={close}>
                      {t(`${KEY}.close`)}
                    </button>
                  </div>
                  {sent && (
                    <p className="tome-share-sent" role="status">
                      {t(`${KEY}.${sent}`)}
                    </p>
                  )}
                </>
              )}
            </WarhammerPanel>
          </div>
        </div>
      )}
    </>
  );
};
