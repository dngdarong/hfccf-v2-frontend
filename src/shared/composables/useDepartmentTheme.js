import { computed, unref } from 'vue'
import { departmentThemeFor } from '../constants/departmentThemes'

export function useDepartmentTheme(workspaceCode, authorizedDepartmentCode = null) {
  const resolvedCode = computed(() => {
    const workspace = unref(workspaceCode)
    return workspace || unref(authorizedDepartmentCode)
  })
  const theme = computed(() => departmentThemeFor(resolvedCode.value))
  const cssVars = computed(() => ({
    '--department-accent': theme.value.accent,
    '--department-accent-soft': theme.value.accentSoft,
    '--department-accent-foreground': theme.value.accentForeground,
    '--department-accent-hover': theme.value.accentHover,
    '--department-accent-border': theme.value.accentBorder,
    '--department-accent-focus': theme.value.accentFocus,
    '--department-on-accent': theme.value.onAccent,
  }))
  return { theme, cssVars }
}
