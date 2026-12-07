import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { WarhammerPanel } from '@/components/global/WarhammerPanel';

/** What a page of the user's own data shows while they are signed out. */
export const SignInPanel = ({
  heading,
  onSignIn,
}: {
  heading: string;
  onSignIn: () => void;
}): ReactElement => {
  const { t } = useTranslation('pages');

  return (
    <div className="container is-max-widescreen mt-4">
      <WarhammerPanel heading={heading}>
        <p className="mb-4">{t('myCharacters.signInPrompt')}</p>
        <button type="button" className="button" onClick={onSignIn}>
          {t('myCharacters.signIn')}
        </button>
      </WarhammerPanel>
    </div>
  );
};
