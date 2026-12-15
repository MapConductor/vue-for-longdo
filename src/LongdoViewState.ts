import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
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
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useLongdoViewState(params: LongdoViewStateParams = {}): LongdoViewStateInterface {
  return useObservedMapViewState(new LongdoViewState(params));
}
