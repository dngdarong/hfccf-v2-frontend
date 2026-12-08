import { useConfirm } from 'primevue/useconfirm'
import { useI18n } from 'vue-i18n'

export function useConfirmAction() {
  const confirm = useConfirm()
  const { t } = useI18n()

  function ask({ message, header = 'feedback.confirm.title', severity = 'primary', icon = 'pi pi-question-circle', confirmLabel = 'feedback.confirm.confirm', cancelLabel = 'feedback.confirm.cancel' }) {
    return new Promise((resolve) => {
      let settled = false
      const finish = (value) => {
        if (!settled) { settled = true; resolve(value) }
      }
      confirm.require({
        header: t(header), message: t(message), icon, severity,
        acceptLabel: t(confirmLabel), rejectLabel: t(cancelLabel),
        accept: () => finish(true), reject: () => finish(false), onHide: () => finish(false),
      })
    })
  }

  return { ask }
}
