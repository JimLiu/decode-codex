// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  createElement,
  lazy,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from "react";

export type RetryableLazyComponent<Props extends object> = ComponentType<Props> & {
  prefetch(): Promise<void>;
};

/**
 * React.lazy wrapper used by route and settings chunks. Failed imports clear
 * both caches so a later render or prefetch can retry the dynamic import.
 */
export function createRetryableLazyComponent<Props extends object>(
  load: () => Promise<ComponentType<Props>>,
): RetryableLazyComponent<Props> {
  let importPromise: Promise<{ default: ComponentType<Props> }> | undefined;
  let prefetchedComponent: ComponentType<Props> | undefined;
  let prefetchPromise: Promise<void> | undefined;

  const loadDefault = () =>
    (importPromise ??= Promise.resolve()
      .then(load)
      .then((component) => ({ default: component }))
      .catch((error: unknown) => {
        importPromise = undefined;
        throw error;
      }));

  const LazyComponent: LazyExoticComponent<ComponentType<Props>> =
    lazy(loadDefault);

  function RetryableLazyComponent(props: Props) {
    const [PrefetchedComponent] = useState(() => prefetchedComponent);
    return PrefetchedComponent == null
      ? createElement(LazyComponent, props)
      : createElement(PrefetchedComponent, props);
  }

  return Object.assign(RetryableLazyComponent, {
    prefetch(): Promise<void> {
      return (prefetchPromise ??= loadDefault()
        .then(({ default: component }) => {
          prefetchedComponent = component;
        })
        .catch((error: unknown) => {
          prefetchPromise = undefined;
          throw error;
        }));
    },
  });
}

/** The source initializer is intentionally empty; it marks this utility's module boundary. */
export function initRetryableLazyComponentFactoryChunk(): void {}
