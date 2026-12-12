# @mapconductor/vue-for-longdo

Longdo Map provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-longdo`; this package adds `<LongdoMapView>` /
`<LongdoMapView2D>` (both 2D) and `useLongdoViewState()`.

Longdo Map API3 loads MapLibre GL JS and its CSS itself from api.longdo.com,
so there is no stylesheet to import.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { LongdoDesign, LongdoMapView, useLongdoViewState } from '@mapconductor/vue-for-longdo';

const bangkok = createGeoPoint({ latitude: 13.7563, longitude: 100.5018 });
const state = useLongdoViewState({
  apiKey: 'YOUR_LONGDO_API_KEY',
  mapDesignType: LongdoDesign.Normal,
  cameraPosition: createMapCameraPosition({ position: bangkok, zoom: 12 }),
});
</script>

<template>
  <LongdoMapView :state="state" style="height: 400px">
    <Marker :position="bangkok" />
  </LongdoMapView>
</template>
```

Same props as react-for-longdo's `LongdoMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`), callbacks can be
written as `@map-click`, `@camera-move-end`, ..., and the children are the
default slot. The API key is read once, when the map is created. A full
example is in `../examples/basic`.
