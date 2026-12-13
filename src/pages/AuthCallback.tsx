import { type ReactElement, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router';
import { SignInError, beginSignIn, completeSignIn } from '@/auth/auth';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';
import { trackLogin } from '@/analytics';

// Where WarAccounts sends the user back after signing in.
export const AuthCallback = (): ReactElement => {
  const { t } = useTranslation('pages');
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const [failure, setFailure] = useState<SignInError['reason'] | null>(null);

  useEffect(() => {
    let active = true;
    completeSignIn(
      new URL(`?${search.toString()}`, globalThis.location.href).href,
    )
      .then((returnTo) => {
        if (active) {
          trackLogin();
          void navigate(returnTo, { replace: true });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setFailure(error instanceof SignInError ? error.reason : 'failed');
        }
      });
    return () => {
      active = false;
    };
  }, [search, navigate]);

  if (failure == null) {
    return (
      <div className="container is-max-widescreen mt-4">
        <progress
          className="progress"
          aria-label={t('authCallback.signingIn')}
        />
      </div>
    );
  }

  return (
    <div className="container is-max-widescreen mt-4">
      <WarhammerPanel heading={t('authCallback.title')}>
        <p className="mb-4">{t(`authCallback.${failure}`)}</p>
        <button
          type="button"
          className="button"
          onClick={() => void beginSignIn('/profile')}
        >
          {t('authCallback.tryAgain')}
        </button>
      </WarhammerPanel>
    </div>
  );
};
