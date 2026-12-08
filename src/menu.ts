import { ref } from 'vue'
import type { DsGameMenuItem } from 'vuetify-design-system'

/** The title-screen menu: every page of the site, in order. */
export const menuItems: (DsGameMenuItem & { to: string })[] = [
    { num: '01', verb: 'Start', label: 'Projects', to: '/projects' },
    { num: '02', verb: 'Explore', label: 'Field Guide', to: '/field-guide' },
    { num: '03', verb: 'Lab', label: 'Theme builder', to: '/lab' },
    { num: '04', verb: 'Options', label: 'Theme & settings', to: '/options' },
    { num: '05', verb: 'Credits', label: 'About & contact', to: '/credits' },
]

/**
 * The page you left the menu for, so going back (Esc or "Menu") puts focus on
 * that menu item again instead of the top of the page.
 */
export const returnTo = ref<string>()
