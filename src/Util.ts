import type { ISubApp } from "./interface.js"

export function loadScript(name: string, url: string) {
  return new Promise((resolve, reject) => {
    try {
      const element = document.getElementById(name)
      if (element && element.parentNode) {
        element.parentNode?.removeChild(element)
      }
      const script = document.createElement('script')
      script.id = name
      script.async = true
      script.src = `${url}?r=${new Date().toISOString()}`
      script.onload = () => resolve(true)
      script.onerror = () => resolve(true)

      document.head.appendChild(script)
    } catch (e) {
      resolve(true)
    }
  })
}

export function loadComponent(scope: any, module: string) {
  return async () => {
    await __webpack_init_sharing__('default')

    const container = scope
    if (!container?.init) {
      return
    }

    await container.init(__webpack_share_scopes__.default)
    const factory = await scope.get(module)
    return factory()
  }
}

export async function loadComponents(subApps: Array<ISubApp>, shouldLoadScript = false) {
  const promises = subApps.map(async (subApp) => {
    const appName = subApp.name

    if (shouldLoadScript) {
      const url = subApp.entry.replace('index.html', '')
      await loadScript(appName, `${url}${appName}.remote-entry.js`)
    }

    const component = await loadComponent(window[appName], appName)()
    if (component) {
      return {
        app: component.default,
        ...subApp
      }
    }
    return undefined
  })
  const components = await Promise.all(promises)
  return components.filter(Boolean)
}

export function loadApplications(subApps: Array<ISubApp>) {
  return loadComponents(subApps, true)
}