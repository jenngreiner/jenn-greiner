import { onMounted, ref, shallowRef, type Ref } from 'vue'

/**
 * Reads computed styles from sample elements after they render, so token
 * tables show what the browser actually applies (with the design system's
 * SASS settings compiled in), not numbers copied from docs.
 *
 * Mark each sample with data-token="<key>" inside the element bound to `root`.
 */
export function useMeasuredStyles<T>(read: (style: CSSStyleDeclaration, el: HTMLElement) => T) {
    const root: Ref<HTMLElement | undefined> = ref()
    const values = shallowRef<Record<string, T>>({})

    async function measure() {
        // Wait for web fonts so text metrics are final.
        await document.fonts?.ready
        const out: Record<string, T> = {}
        root.value?.querySelectorAll<HTMLElement>('[data-token]').forEach(el => {
            out[el.dataset.token!] = read(getComputedStyle(el), el)
        })
        values.value = out
    }

    onMounted(measure)
    return { root, values, measure }
}

/** "16px" → "16px (1rem)" against the root font size. */
export function pxAndRem(px: string): string {
    const n = parseFloat(px)
    if (Number.isNaN(n)) return px
    const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    const rem = +(n / root).toFixed(4)
    return `${+n.toFixed(2)}px (${rem}rem)`
}
