import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

// À utiliser à la place de `next/link` et `next/navigation` dans le site public :
// ces versions ajoutent automatiquement le préfixe /en quand le visiteur est en anglais.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
