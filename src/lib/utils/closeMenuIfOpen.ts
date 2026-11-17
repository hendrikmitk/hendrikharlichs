import { isMenuOpen } from '#lib/store.ts';

const closeMenuIfOpen = () => isMenuOpen && isMenuOpen.set(false);

export default closeMenuIfOpen;
