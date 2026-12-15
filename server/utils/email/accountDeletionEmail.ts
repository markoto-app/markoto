import type { AppLocale } from '~~/shared/utils/documents/duplicateTitle'

// The two account-deletion emails ("scheduled for deletion", "deletion was
// cancelled"): plain text, in the language the user made the request in,
// with the full address of the profile page on its own line so mail
// clients turn it into a link.

interface Copy {
  requestedSubject: string
  scheduled: (date: string) => string
  cancel: string
  /** Shown without a site URL: where to go by hand. */
  cancelWithoutLink: string
  cancelledSubject: string
  cancelledBody: string
}

const COPY: Record<AppLocale, Copy> = {
  en: {
    requestedSubject: 'Your markoto account is scheduled for deletion',
    scheduled: date => `Your account will be permanently deleted on ${date}. You can cancel this at any time before then.`,
    cancel: 'If you did not request this, sign in and cancel the deletion on your profile:',
    cancelWithoutLink: 'If you did not request this, sign in, open Settings → Profile and cancel the deletion.',
    cancelledSubject: 'Your markoto account deletion was cancelled',
    cancelledBody: 'Your scheduled account deletion has been cancelled. Your account stays as it is.'
  },
  de: {
    requestedSubject: 'Dein markoto-Konto ist zur Löschung vorgesehen',
    scheduled: date => `Dein Konto wird am ${date} dauerhaft gelöscht. Bis dahin kannst du die Löschung jederzeit abbrechen.`,
    cancel: 'Falls du das nicht veranlasst hast, melde dich an und brich die Löschung in deinem Profil ab:',
    cancelWithoutLink: 'Falls du das nicht veranlasst hast, melde dich an, öffne Einstellungen → Profil und brich die Löschung ab.',
    cancelledSubject: 'Die Löschung deines markoto-Kontos wurde abgebrochen',
    cancelledBody: 'Die vorgesehene Löschung deines Kontos wurde abgebrochen. Dein Konto bleibt, wie es ist.'
  },
  fr: {
    requestedSubject: 'La suppression de votre compte markoto est programmée',
    scheduled: date => `Votre compte sera supprimé définitivement le ${date}. Vous pouvez annuler cette suppression à tout moment avant cette date.`,
    cancel: 'Si vous n\'êtes pas à l\'origine de cette demande, connectez-vous et annulez la suppression dans votre profil :',
    cancelWithoutLink: 'Si vous n\'êtes pas à l\'origine de cette demande, connectez-vous, ouvrez Réglages → Profil et annulez la suppression.',
    cancelledSubject: 'La suppression de votre compte markoto a été annulée',
    cancelledBody: 'La suppression programmée de votre compte a été annulée. Votre compte reste tel quel.'
  },
  es: {
    requestedSubject: 'Se ha programado la eliminación de tu cuenta de markoto',
    scheduled: date => `Tu cuenta se eliminará definitivamente el ${date}. Puedes cancelarlo en cualquier momento antes de esa fecha.`,
    cancel: 'Si no lo has solicitado tú, inicia sesión y cancela la eliminación en tu perfil:',
    cancelWithoutLink: 'Si no lo has solicitado tú, inicia sesión, abre Ajustes → Perfil y cancela la eliminación.',
    cancelledSubject: 'Se ha cancelado la eliminación de tu cuenta de markoto',
    cancelledBody: 'Se ha cancelado la eliminación programada de tu cuenta. Tu cuenta sigue igual.'
  },
  it: {
    requestedSubject: 'L\'eliminazione del tuo account markoto è programmata',
    scheduled: date => `Il tuo account sarà eliminato definitivamente il ${date}. Puoi annullare l'eliminazione in qualsiasi momento prima di quella data.`,
    cancel: 'Se la richiesta non è partita da te, accedi e annulla l\'eliminazione nel tuo profilo:',
    cancelWithoutLink: 'Se la richiesta non è partita da te, accedi, apri Impostazioni → Profilo e annulla l\'eliminazione.',
    cancelledSubject: 'L\'eliminazione del tuo account markoto è stata annullata',
    cancelledBody: 'L\'eliminazione programmata del tuo account è stata annullata. Il tuo account resta com\'è.'
  },
  ja: {
    requestedSubject: 'markotoアカウントの削除が予約されました',
    scheduled: date => `アカウントは ${date} に完全に削除されます。それまでいつでもキャンセルできます。`,
    cancel: 'お心当たりがない場合は、ログインしてプロフィールから削除をキャンセルしてください：',
    cancelWithoutLink: 'お心当たりがない場合は、ログインして、設定 → プロフィールを開き、削除をキャンセルしてください。',
    cancelledSubject: 'markotoアカウントの削除がキャンセルされました',
    cancelledBody: '予約されていたアカウントの削除はキャンセルされました。アカウントはそのまま残ります。'
  },
  zh: {
    requestedSubject: '你的 markoto 账号已安排删除',
    scheduled: date => `你的账号将于 ${date} 被永久删除。你可以在此之前随时取消。`,
    cancel: '如果这不是你本人的操作，请登录并在个人资料页取消删除：',
    cancelWithoutLink: '如果这不是你本人的操作，请登录，打开设置 → 个人资料，然后取消删除。',
    cancelledSubject: '你的 markoto 账号删除已取消',
    cancelledBody: '已安排的账号删除已取消。你的账号保持不变。'
  }
}

/**
 * Pure: subject + body of the "scheduled for deletion" email. `baseUrl` is
 * the configured site origin (`emailLinkBaseUrl`), never the request host;
 * without one the mail names the page instead of linking to it.
 */
export function buildAccountDeletionRequestedEmail(locale: AppLocale, baseUrl: string | null, graceUntil: Date): { subject: string, body: string } {
  const copy = COPY[locale]
  // The day in UTC, so the same request names the same day wherever the server runs.
  const date = graceUntil.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  const lines = [copy.scheduled(date), '']
  if (baseUrl) lines.push(copy.cancel, `${baseUrl}/settings/profile`)
  else lines.push(copy.cancelWithoutLink)
  return { subject: copy.requestedSubject, body: lines.join('\n') }
}

/** Pure: subject + body of the "deletion was cancelled" email. */
export function buildAccountDeletionCancelledEmail(locale: AppLocale): { subject: string, body: string } {
  const copy = COPY[locale]
  return { subject: copy.cancelledSubject, body: copy.cancelledBody }
}
