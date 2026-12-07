import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'build',
    rollupOptions: {
        // This function is used to filter out specific warnings during the build process. In this case, it ignores warnings related to module-level directives.
        // Check occasionally if this is still needed, as it may be a temporary fix.
        onwarn(warning, warn) {
            if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
            warn(warning);
        },
    },
  },
});