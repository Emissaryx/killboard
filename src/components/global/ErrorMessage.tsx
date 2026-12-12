import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';

export const ErrorMessage = ({
  message,
  name,
  customText,
  onRetry,
}: {
  message?: string;
  name?: string;
  customText?: string | null;
  onRetry?: () => void;
}): ReactElement => {
  const { t } = useTranslation('components');

  return (
    <div className="notification is-danger">
      <p>{t('global.errorMessage.errorWithSadSmiley')}</p>
      {name && <pre>{name}</pre>}
      {message && <pre>{message}</pre>}
      {customText}
      {onRetry && (
        <button className="button is-small" onClick={onRetry} type="button">
          {t('global.errorMessage.retry', { defaultValue: 'Retry' })}
        </button>
      )}
    </div>
  );
};
