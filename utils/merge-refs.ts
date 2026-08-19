import type { Ref, RefCallback } from 'react';

/**
 * Combines multiple refs (callback or object) into one callback ref, so a single DOM
 * node can be observed by more than one hook/consumer at once (e.g. a parent's scroll
 * tracking ref alongside a component's own useInView ref).
 */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref && typeof ref === 'object') {
        (ref as { current: T | null }).current = node;
      }
    }
  };
}
