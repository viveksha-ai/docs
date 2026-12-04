import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'

// Яндекс.Метрика (ID 112090086, общий с лендинга): VitePress после первой
// загрузки работает как SPA — tag.js сам считает только первый просмотр,
// переходы между страницами считаем хуком роутера (ym 'hit').
// lastPath подавляет дубль на первичной загрузке (router.go() на старте).
let lastPath: string | null = null

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // Кнопка возврата на основной домен в шапке доки (запрос Сергея 06.09:
      // из /docs/ не было выхода на главную страницу домена).
      'nav-bar-content-after': () =>
        h(
          'a',
          {
            href: 'https://viveksha.ru/',
            class: 'main-site-btn',
            target: '_blank',
            rel: 'noreferrer',
          },
          'На главную'
        ),
    })
  },
  enhanceApp({ router }: any) {
    if (typeof window === 'undefined' || !router) return
    const prev = router.onAfterRouteChange?.bind(router)
    router.onAfterRouteChange = async (href: string) => {
      try {
        await prev?.(href)
        const path = new URL(href, location.origin).pathname
        if (lastPath !== null && lastPath !== path) {
          ;(window as any).ym?.(112090086, 'hit', location.origin + href)
        }
        lastPath = path
      } catch (e) {
        console.error('[metrika] hit failed', e)
      }
    }
  }
}