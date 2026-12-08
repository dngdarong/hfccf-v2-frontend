import { useToast } from 'primevue/usetoast'
import { useI18n } from 'vue-i18n'

const durations = { success: 3000, info: 4000, warn: 5000, error: 6000 }

export function useNotification() {
  const toast = useToast()
  const { t } = useI18n()

  function show(severity, message, title = `feedback.notifications.${severity === 'warn' ? 'warning' : severity}`) {
    toast.add({ severity, summary: t(title), detail: t(message), life: durations[severity] || durations.info })
  }

  return {
    success: (message, title) => show('success', message, title),
    error: (message, title) => show('error', message, title),
    warning: (message, title) => show('warn', message, title),
    info: (message, title) => show('info', message, title),
  }
}
