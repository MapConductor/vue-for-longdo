import {
  LongdoViewState,
  type LongdoViewStateInterface,
  type LongdoViewStateParams,
} from '@mapconductor/js-for-longdo';

/**
 * Creates the view state for a `<LongdoMapView>`. The Vue counterpart of
 * react-for-longdo's `useLongdoViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useLongdoViewState(params: LongdoViewStateParams = {}): LongdoViewStateInterface {
  return new LongdoViewState(params);
}
