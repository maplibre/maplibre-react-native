## [11.5.3](https://github.com/maplibre/maplibre-react-native/compare/v11.5.2...v11.5.3) (2026-12-31)

### Bug Fixes

- **Android:** register location engine sources as kotlin.sourceDirs ([#1775](https://github.com/maplibre/maplibre-react-native/issues/1775)) ([cff83ab](https://github.com/maplibre/maplibre-react-native/commit/cff83ab7d1ac822006e3b7c2cd2f339ccbb90020))
- **Android:** stop Map when host is paused ([#1779](https://github.com/maplibre/maplibre-react-native/issues/1779)) ([485cc07](https://github.com/maplibre/maplibre-react-native/commit/485cc079c4a392e80539f9fba5c48bf5effaf293))

## [11.5.2](https://github.com/maplibre/maplibre-react-native/compare/v11.5.1...v11.5.2) (2026-12-01)

### Bug Fixes

- **iOS:** prevent crash on nil values in MLRNLogModule log events ([#1730](https://github.com/maplibre/maplibre-react-native/issues/1730)) ([aa0755e](https://github.com/maplibre/maplibre-react-native/commit/aa0755eb344f3fc094abf0c9c557322e6d64348d))
- **Layer:** accept hillshade shadow and highlight colors ([#1757](https://github.com/maplibre/maplibre-react-native/issues/1757)) ([3d15f6b](https://github.com/maplibre/maplibre-react-native/commit/3d15f6b4bd5afb2981db9fdecfc9abe1f82a3b09))

## [11.5.1](https://github.com/maplibre/maplibre-react-native/compare/v11.5.0...v11.5.1) (2026-10-29)

### Bug Fixes

- **Android:** default NativeUserLocation to normal mode and apply props after activation ([#1742](https://github.com/maplibre/maplibre-react-native/issues/1742)) ([9aeb9fd](https://github.com/maplibre/maplibre-react-native/commit/9aeb9fdfd0bc4dd2dc7c632669b383622ce99fb3))

# [11.5.0](https://github.com/maplibre/maplibre-react-native/compare/v11.4.1...v11.5.0) (2026-10-04)

### Features

- add feature state API ([#1651](https://github.com/maplibre/maplibre-react-native/issues/1651)) ([a047317](https://github.com/maplibre/maplibre-react-native/commit/a0473179523d94b50dee4e2d910792fe7cabc2a7))

## [11.4.1](https://github.com/maplibre/maplibre-react-native/compare/v11.4.0...v11.4.1) (2026-10-01)

### Bug Fixes

- **iOS:** only add MLRN SPM to requiring targets ([#1703](https://github.com/maplibre/maplibre-react-native/issues/1703)) ([d6bf679](https://github.com/maplibre/maplibre-react-native/commit/d6bf679f80352d5f7f14db639a669682256e8bf0))

# [11.4.0](https://github.com/maplibre/maplibre-react-native/compare/v11.3.10...v11.4.0) (2026-09-19)

### Features

- **Android:** upgrade MapLibre Native to 13.6.1 ([#1652](https://github.com/maplibre/maplibre-react-native/issues/1652)) ([325d0ef](https://github.com/maplibre/maplibre-react-native/commit/325d0ef88354a7d06c19ab803a294fe2c173cbc0))
- **iOS:** upgrade MapLibre Native to 6.31.0 ([#1653](https://github.com/maplibre/maplibre-react-native/issues/1653)) ([e23c7ab](https://github.com/maplibre/maplibre-react-native/commit/e23c7abda0d6a733960861fb1d489ebec7fd4575))

## [11.3.10](https://github.com/maplibre/maplibre-react-native/compare/v11.3.9...v11.3.10) (2026-09-07)

### Bug Fixes

- **iOS:** GeoJSONSource recycling ([#1636](https://github.com/maplibre/maplibre-react-native/issues/1636)) ([0a32125](https://github.com/maplibre/maplibre-react-native/commit/0a32125926da459396ef53448afb243fbea8745b))

## [11.3.9](https://github.com/maplibre/maplibre-react-native/compare/v11.3.8...v11.3.9) (2026-09-05)

### Bug Fixes

- **android:** skip explicit Kotlin plugin when AGP provides built-in Kotlin ([#1645](https://github.com/maplibre/maplibre-react-native/issues/1645)) ([07027b6](https://github.com/maplibre/maplibre-react-native/commit/07027b6b5e88df337ef3da33dfc72914de736a54))
- **iOS:** serialize style image loads to avoid CUICatalog heap corruption ([#1602](https://github.com/maplibre/maplibre-react-native/issues/1602)) ([f07990c](https://github.com/maplibre/maplibre-react-native/commit/f07990c76fb7d59705155928e2cc6c8e75f4d9f1))

## [11.3.8](https://github.com/maplibre/maplibre-react-native/compare/v11.3.7...v11.3.8) (2026-09-01)

### Bug Fixes

- **Android:** prevent two map ANR deadlocks and a camera NullPointerException ([#1600](https://github.com/maplibre/maplibre-react-native/issues/1600)) ([5f0e14b](https://github.com/maplibre/maplibre-react-native/commit/5f0e14bee6cdf5ff5a9a5248ede1e8fc2100104a))
- **iOS:** prevent NaN edge insets from \_clippedPadding on zero-sized map view ([#1638](https://github.com/maplibre/maplibre-react-native/issues/1638)) ([3c3befd](https://github.com/maplibre/maplibre-react-native/commit/3c3befdb3d24c068a6918ae83b204840cf3cf656))

## [11.3.7](https://github.com/maplibre/maplibre-react-native/compare/v11.3.6...v11.3.7) (2026-08-22)

### Bug Fixes

- **android:** shorten TransformRequestInterceptor log tag where SDK constrains ([#1601](https://github.com/maplibre/maplibre-react-native/issues/1601)) ([0ab0c7d](https://github.com/maplibre/maplibre-react-native/commit/0ab0c7d563413d53ad463ec971297d0ad63def9b))

## [11.3.6](https://github.com/maplibre/maplibre-react-native/compare/v11.3.5...v11.3.6) (2026-06-25)

### Bug Fixes

- **android:** guard stale map child indexes ([#1596](https://github.com/maplibre/maplibre-react-native/issues/1596)) ([ed990af](https://github.com/maplibre/maplibre-react-native/commit/ed990afef2443cdf73e9f27ee2f00842fee57006))

## [11.3.5](https://github.com/maplibre/maplibre-react-native/compare/v11.3.4...v11.3.5) (2026-06-24)

### Bug Fixes

- **iOS:** image loading EXC_BAD_ACCESS ([#1590](https://github.com/maplibre/maplibre-react-native/issues/1590)) ([4f82513](https://github.com/maplibre/maplibre-react-native/commit/4f825131242be36198738d5acd77e3bf02039028))

## [11.3.4](https://github.com/maplibre/maplibre-react-native/compare/v11.3.3...v11.3.4) (2026-06-08)

### Bug Fixes

- **Android:** use getReactTag for react-native >= 0.87 compatibility ([#1583](https://github.com/maplibre/maplibre-react-native/issues/1583)) ([165174e](https://github.com/maplibre/maplibre-react-native/commit/165174efe3a24d3dff43cc37a1c53af8f7686ea2))

## [11.3.3](https://github.com/maplibre/maplibre-react-native/compare/v11.3.2...v11.3.3) (2026-06-06)

### Bug Fixes

- **expo:** import config-plugins from `expo/` instead of `@expo/` ([#1582](https://github.com/maplibre/maplibre-react-native/issues/1582)) ([d03a0dd](https://github.com/maplibre/maplibre-react-native/commit/d03a0ddfbcb4efabd47a22ae54a205697aed5286))

## [11.3.2](https://github.com/maplibre/maplibre-react-native/compare/v11.3.1...v11.3.2) (2026-06-01)

### Bug Fixes

- **Android:** Source Layers out of bounds ([#1572](https://github.com/maplibre/maplibre-react-native/issues/1572)) ([2c27f43](https://github.com/maplibre/maplibre-react-native/commit/2c27f43f18f3888ee55ee8659db53d48fa7d7edb))
- **iOS:** avoid UUID collision when injecting SPM ([#1500](https://github.com/maplibre/maplibre-react-native/issues/1500)) ([fe7a3be](https://github.com/maplibre/maplibre-react-native/commit/fe7a3be7ba93203992bcbeb2e8cd2092e48c7795))

## [11.3.1](https://github.com/maplibre/maplibre-react-native/compare/v11.3.0...v11.3.1) (2026-06-01)

### Bug Fixes

- **iOS:** apply hitbox for Source onPress ([#1570](https://github.com/maplibre/maplibre-react-native/issues/1570)) ([0e8d349](https://github.com/maplibre/maplibre-react-native/commit/0e8d3496f42a559a468c11cf6b2341e89b04ffe9))

# [11.3.0](https://github.com/maplibre/maplibre-react-native/compare/v11.2.1...v11.3.0) (2026-05-30)

### Features

- **Android:** upgrade MapLibre Native to 13.2.0 ([#1561](https://github.com/maplibre/maplibre-react-native/issues/1561)) ([a2f7c7f](https://github.com/maplibre/maplibre-react-native/commit/a2f7c7fbee856d184265ad7ba8be8f4dbcd842a7))
- **iOS:** upgrade MapLibre Native to 6.26.0 ([#1563](https://github.com/maplibre/maplibre-react-native/issues/1563)) ([eefdc21](https://github.com/maplibre/maplibre-react-native/commit/eefdc2168467f66143c3cf7bc307a09d0f80f6ec))

## [11.2.1](https://github.com/maplibre/maplibre-react-native/compare/v11.2.0...v11.2.1) (2026-05-12)

### Bug Fixes

- **iOS:** Map compass false ([#1539](https://github.com/maplibre/maplibre-react-native/issues/1539)) ([6b9d8d5](https://github.com/maplibre/maplibre-react-native/commit/6b9d8d50693ee78b5acdcdac1a7bfd52967b82bf))

# [11.2.0](https://github.com/maplibre/maplibre-react-native/compare/v11.1.2...v11.2.0) (2026-05-12)

### Features

- add `Layer` type `color-relief` ([#1537](https://github.com/maplibre/maplibre-react-native/issues/1537)) ([1c886bd](https://github.com/maplibre/maplibre-react-native/commit/1c886bd99a6f3b23bdcd6670077b04f9f6e6ac19))

## [11.1.2](https://github.com/maplibre/maplibre-react-native/compare/v11.1.1...v11.1.2) (2026-05-11)

### Bug Fixes

- **GeoJSONSource:** add getAnimatableRef ([#1536](https://github.com/maplibre/maplibre-react-native/issues/1536)) ([be54c52](https://github.com/maplibre/maplibre-react-native/commit/be54c526d1e9d877667f2060922067c6824739b5))

## [11.1.1](https://github.com/maplibre/maplibre-react-native/compare/v11.1.0...v11.1.1) (2026-05-08)

### Bug Fixes

- **Android:** remove ViewGroupManager.getViewZIndex (removed upstream) ([#1522](https://github.com/maplibre/maplibre-react-native/issues/1522)) ([aa22e94](https://github.com/maplibre/maplibre-react-native/commit/aa22e940280e6ddf40daa438feb189ec2ca6d437))

# [11.1.0](https://github.com/maplibre/maplibre-react-native/compare/v11.0.3...v11.1.0) (2026-05-07)

### Features

- add `Layer` type `hillshade` and `RasterDEMSource` ([#1458](https://github.com/maplibre/maplibre-react-native/issues/1458)) ([d272e74](https://github.com/maplibre/maplibre-react-native/commit/d272e74e0a616ad3e58c40c104e3a8aac4e66c20))

## [11.0.3](https://github.com/maplibre/maplibre-react-native/compare/v11.0.2...v11.0.3) (2026-05-06)

### Bug Fixes

- **Android:** throw proper error for missing props on tile sources ([#1498](https://github.com/maplibre/maplibre-react-native/issues/1498)) ([e366b37](https://github.com/maplibre/maplibre-react-native/commit/e366b37126d9ebf96d19920741ca81a5ad154aa1))

## [11.0.2](https://github.com/maplibre/maplibre-react-native/compare/v11.0.1...v11.0.2) (2026-04-24)

### Bug Fixes

- **iOS:** avoid duplicate MapLibre.xcframework-ios.signature for Expo and RN ([#1490](https://github.com/maplibre/maplibre-react-native/issues/1490)) ([a0db728](https://github.com/maplibre/maplibre-react-native/commit/a0db72816c4c56f86ba81255b4690321ad290072))

## [11.0.1](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0...v11.0.1) (2026-04-21)

### Bug Fixes

- **Android:** reduce memory usage for GeoJSONSource data ([#1462](https://github.com/maplibre/maplibre-react-native/issues/1462)) ([3c4a3da](https://github.com/maplibre/maplibre-react-native/commit/3c4a3da91e39e8d078356790b7c267808163e17c))

# [11.0.0](https://github.com/maplibre/maplibre-react-native/compare/v10.4.2...v11.0.0) (2026-04-17)

> [!IMPORTANT]
> MapLibre React Native v11 is the first release to only support the new architecture. As this required significant changes to the implementation, the APIs were also improved and are based upon MapLibre GL JS.
>
> Please follow the [v11 migration guide](https://github.com/maplibre/maplibre-react-native/blob/main/docs/content/setup/migrations/v11.md) for upgrading.

### Bug Fixes

- add getAnimatableRef for reanimated v4 compatibility ([#1404](https://github.com/maplibre/maplibre-react-native/issues/1404)) ([c966818](https://github.com/maplibre/maplibre-react-native/commit/c966818f7f0071660c87926eec4c7782677eadd8))
- align ViewAnnotation selection behavior ([#1325](https://github.com/maplibre/maplibre-react-native/issues/1325)) ([ec2bb87](https://github.com/maplibre/maplibre-react-native/commit/ec2bb87dc5a7b5f9689cd83971ae1a32a19c9465))
- **Android:** add safe area insets to Map ornaments ([#1400](https://github.com/maplibre/maplibre-react-native/issues/1400)) ([ae41fca](https://github.com/maplibre/maplibre-react-native/commit/ae41fca2a844a6b09e76ab7d818912a3f82613ee))
- **Android:** call MapLibre.getInstance from createViewInstance ([#1433](https://github.com/maplibre/maplibre-react-native/issues/1433)) ([6bb8b6b](https://github.com/maplibre/maplibre-react-native/commit/6bb8b6b595d647c55f74d054b118a722dc22d2df))
- **Android:** don't propagate Marker onPress to Map ([#1317](https://github.com/maplibre/maplibre-react-native/issues/1317)) ([64705a1](https://github.com/maplibre/maplibre-react-native/commit/64705a15c03cafe8d8de55135929ada2261fffb6))
- **Android:** dynamic ornament position updates ([#1278](https://github.com/maplibre/maplibre-react-native/issues/1278)) ([f8ee83f](https://github.com/maplibre/maplibre-react-native/commit/f8ee83facce2e043512aeb327f0240362f396be2))
- **Android:** emit onRegionIsChanging from Map for double tap zoom ([#1379](https://github.com/maplibre/maplibre-react-native/issues/1379)) ([c51afa3](https://github.com/maplibre/maplibre-react-native/commit/c51afa30b98c4697d75dacb07496ece01d03931d))
- **Android:** initial attribution position ([#1416](https://github.com/maplibre/maplibre-react-native/issues/1416)) ([0b357db](https://github.com/maplibre/maplibre-react-native/commit/0b357db339aedffdc90029d6d3b46ada0d839ced))
- **Android:** keep MapLibre.getInstance from module ([#1435](https://github.com/maplibre/maplibre-react-native/issues/1435)) ([7465fea](https://github.com/maplibre/maplibre-react-native/commit/7465fea213705be39e96644150be387cd09b73e6))
- **Android:** Map memory leak ([#1384](https://github.com/maplibre/maplibre-react-native/issues/1384)) ([d416bca](https://github.com/maplibre/maplibre-react-native/commit/d416bca86074d940961242ee7b05ad71b524d6e7))
- **Android:** MapView onPress structure ([#1178](https://github.com/maplibre/maplibre-react-native/issues/1178)) ([1292ef9](https://github.com/maplibre/maplibre-react-native/commit/1292ef9a37821ce5a43c2dba8cc31f8ae9cfe81a))
- **Android:** MapView region change events center ([#1183](https://github.com/maplibre/maplibre-react-native/issues/1183)) ([c5ab2a0](https://github.com/maplibre/maplibre-react-native/commit/c5ab2a0f33c817ecf4711db256f0fbd9351bdd28))
- **Android:** Marker anchor ([#1316](https://github.com/maplibre/maplibre-react-native/issues/1316)) ([80d01b6](https://github.com/maplibre/maplibre-react-native/commit/80d01b6a47bab50cbf1c267f597b697adfd3354f))
- **Android:** pausing OfflinePack ([#1378](https://github.com/maplibre/maplibre-react-native/issues/1378)) ([3270665](https://github.com/maplibre/maplibre-react-native/commit/3270665b4f536516df03817cdfc3ed2dba1f4ec3))
- **Android:** remove Marker disableClippingRecursively ([#1377](https://github.com/maplibre/maplibre-react-native/issues/1377)) ([66df5ef](https://github.com/maplibre/maplibre-react-native/commit/66df5ef995a248cde2ecd731cb694dc1e5a51137))
- **Android:** resolve takeSnap with uri directly ([#1092](https://github.com/maplibre/maplibre-react-native/issues/1092)) ([d26e47b](https://github.com/maplibre/maplibre-react-native/commit/d26e47b71363399a37bc1e8071212b64805a2363))
- **Android:** revert location engine to default ([#1324](https://github.com/maplibre/maplibre-react-native/issues/1324)) ([61e5f40](https://github.com/maplibre/maplibre-react-native/commit/61e5f403ecaa666d9f6a827c4ebc4b5d7cf49da7))
- **Android:** uniformly apply pixel density to events ([#1280](https://github.com/maplibre/maplibre-react-native/issues/1280)) ([5bf1c08](https://github.com/maplibre/maplibre-react-native/commit/5bf1c081ab9b8e82fe2e1130e1b5474e62a321d2))
- **AnimatedPoint:** don’t shadow \_listeners ([#1283](https://github.com/maplibre/maplibre-react-native/issues/1283)) ([172f9dc](https://github.com/maplibre/maplibre-react-native/commit/172f9dcbd4a0e1662bc997313e01237e9b61e1b9))
- Camera onTrackUserLocationChange null value ([#1113](https://github.com/maplibre/maplibre-react-native/issues/1113)) ([728368c](https://github.com/maplibre/maplibre-react-native/commit/728368c8f583daf7a4f92f19a0444eb944da47db))
- export MLRNCustomHeaders from Pods ([#1052](https://github.com/maplibre/maplibre-react-native/issues/1052)) ([6505766](https://github.com/maplibre/maplibre-react-native/commit/6505766d78ee7e1a5f02c2eef5f7f417a3579f31))
- FollyConvert.h imports for static linking ([#1262](https://github.com/maplibre/maplibre-react-native/issues/1262)) ([814481d](https://github.com/maplibre/maplibre-react-native/commit/814481dc702e4955f1df29a4cac12691a9e93ff8))
- **GeoJSONSource:** clearing clusterProperties ([#1252](https://github.com/maplibre/maplibre-react-native/issues/1252)) ([0a46e4a](https://github.com/maplibre/maplibre-react-native/commit/0a46e4adc86ab32c061bfbec88b6a4088a59ca2e))
- **GeoJSONSource:** using url as data ([#1242](https://github.com/maplibre/maplibre-react-native/issues/1242)) ([a018f52](https://github.com/maplibre/maplibre-react-native/commit/a018f523d07a3ca1fc0646bda8e4b37c295e2ae3))
- **Images:** unwrap event payload ([#1207](https://github.com/maplibre/maplibre-react-native/issues/1207)) ([e810b07](https://github.com/maplibre/maplibre-react-native/commit/e810b07878d9e90da8ac8d2db3b9a98e0793c0a2))
- **iOS:** add PBXShellScriptBuildPhase once ([#1403](https://github.com/maplibre/maplibre-react-native/issues/1403)) ([1d44333](https://github.com/maplibre/maplibre-react-native/commit/1d4433370c4f5e13a9d8dbfc5376427a12d64751))
- **iOS:** fully reset Camera on recycle ([#1318](https://github.com/maplibre/maplibre-react-native/issues/1318)) ([954a0c2](https://github.com/maplibre/maplibre-react-native/commit/954a0c241ce82ac41d1c90b4f22af1b171f0764d))
- **iOS:** fully reset Layer on recycle ([#1319](https://github.com/maplibre/maplibre-react-native/issues/1319)) ([d720afa](https://github.com/maplibre/maplibre-react-native/commit/d720afa10ddb3fa9b55ace257e7eb3ac7cd1ed80))
- **iOS:** handle NSNull in style prop to prevent crash ([#1277](https://github.com/maplibre/maplibre-react-native/issues/1277)) ([4f6bb68](https://github.com/maplibre/maplibre-react-native/commit/4f6bb684f3c4a002dfb03dc0ed101ec170129bc2))
- **iOS:** ImageSource load initial local url ([#1263](https://github.com/maplibre/maplibre-react-native/issues/1263)) ([e0e4710](https://github.com/maplibre/maplibre-react-native/commit/e0e471001f4014ffce6a5e11bc7a64a4185777a4))
- **iOS:** Map.project align order of longitude, latitude ([#1288](https://github.com/maplibre/maplibre-react-native/issues/1288)) ([824e6f1](https://github.com/maplibre/maplibre-react-native/commit/824e6f1335a644fffeaf875d7ece2fac96d1b1e9))
- **iOS:** MapView methods references ([#1129](https://github.com/maplibre/maplibre-react-native/issues/1129)) ([39a7d94](https://github.com/maplibre/maplibre-react-native/commit/39a7d94c6ddc35f21bf82eaf8ae3881f11d7955b))
- **iOS:** Marker anchor center and top-left ([#1301](https://github.com/maplibre/maplibre-react-native/issues/1301)) ([25689c8](https://github.com/maplibre/maplibre-react-native/commit/25689c878c0d1f563d1c913270a69ad6c3d17b6c))
- **iOS:** offline pack migration wait to be loaded ([#1434](https://github.com/maplibre/maplibre-react-native/issues/1434)) ([7636772](https://github.com/maplibre/maplibre-react-native/commit/7636772c3efc069dc8d042245261f8d97a40eb3e))
- **iOS:** preserve native annotation drag for custom view annotations ([#1420](https://github.com/maplibre/maplibre-react-native/issues/1420)) ([fb24424](https://github.com/maplibre/maplibre-react-native/commit/fb244241eea08e16b7af3eccec3580b05bce7ee5))
- **iOS:** remove Bridge usage for fetching images ([#1361](https://github.com/maplibre/maplibre-react-native/issues/1361)) ([ef3ff14](https://github.com/maplibre/maplibre-react-native/commit/ef3ff145ea9b2bbb0ad253d1ac404f2f8d806b71))
- **iOS:** reset Camera initialViewState for recycle ([#1264](https://github.com/maplibre/maplibre-react-native/issues/1264)) ([d393d05](https://github.com/maplibre/maplibre-react-native/commit/d393d056c27b90a9688e20666db789f96502c93e))
- **Layer:** warn only once about deprecations and remove interal usage ([#1284](https://github.com/maplibre/maplibre-react-native/issues/1284)) ([4707c0d](https://github.com/maplibre/maplibre-react-native/commit/4707c0d5ee5a80545fb8d699dacc61b8f672ec5c))
- make MapView fill parent ([#1110](https://github.com/maplibre/maplibre-react-native/issues/1110)) ([c21197e](https://github.com/maplibre/maplibre-react-native/commit/c21197e3e825c3ec2ae5851c9882d035606c8d41))
- make Marker and ViewAnnotation compatible with reanimated ([#1299](https://github.com/maplibre/maplibre-react-native/issues/1299)) ([7e9b1a4](https://github.com/maplibre/maplibre-react-native/commit/7e9b1a4062ebd2d1fdc3de34e0489d7e9437a13d))
- make ViewAnnotation and Marker compatible with reanimated v4 ([#1326](https://github.com/maplibre/maplibre-react-native/issues/1326)) ([8ecc4a6](https://github.com/maplibre/maplibre-react-native/commit/8ecc4a67d3fdf06dc65c91e89fbf9f4be67394c3))
- MapView contentInset optionals on Android ([#1090](https://github.com/maplibre/maplibre-react-native/issues/1090)) ([0a3481a](https://github.com/maplibre/maplibre-react-native/commit/0a3481ac70bcad07a7af9e6107acb3d36ef06809))
- MapView project and unproject results ([#1141](https://github.com/maplibre/maplibre-react-native/issues/1141)) ([a00570a](https://github.com/maplibre/maplibre-react-native/commit/a00570ad1dbf03634c993148c7fa8744a8384c4e))
- **MapView:** onPress bubbles from Sources ([#1211](https://github.com/maplibre/maplibre-react-native/issues/1211)) ([d7dee4b](https://github.com/maplibre/maplibre-react-native/commit/d7dee4bfe1d372ad49d4872cf5c901ccfce6541e))
- **MapView:** use codegen for AndroidTextureMapView ([#1210](https://github.com/maplibre/maplibre-react-native/issues/1210)) ([848d3b3](https://github.com/maplibre/maplibre-react-native/commit/848d3b3caf65e58e0342ecc7899fba3c82e4be01))
- **OfflineManager:** remove payload wrapper from events ([#1181](https://github.com/maplibre/maplibre-react-native/issues/1181)) ([4258aef](https://github.com/maplibre/maplibre-react-native/commit/4258aefe6d3c5380f684a1c0778d0825f4ce3494))
- upgrade @maplibre/maplibre-gl-style-spec to 24.4.1 ([#1314](https://github.com/maplibre/maplibre-react-native/issues/1314)) ([753ce87](https://github.com/maplibre/maplibre-react-native/commit/753ce874d4c6285248237167040588229400ccfe))

### Features

- add `compassHiddenFacingNorth` to `MapView` ([#1232](https://github.com/maplibre/maplibre-react-native/issues/1232)) ([ad7c24c](https://github.com/maplibre/maplibre-react-native/commit/ad7c24cc0c7f49469a52bb7355acc50a39299bf7))
- add Marker onPress ([#1386](https://github.com/maplibre/maplibre-react-native/issues/1386)) ([c7b6714](https://github.com/maplibre/maplibre-react-native/commit/c7b6714b94468882cc11b429498ac683690ce98e))
- add scale bar support ([#1382](https://github.com/maplibre/maplibre-react-native/issues/1382)) ([86fb5b1](https://github.com/maplibre/maplibre-react-native/commit/86fb5b138c2d9403f7aff969e38fa030790f7936))
- add TransformRequestManager ([#1397](https://github.com/maplibre/maplibre-react-native/issues/1397)) ([599e2a4](https://github.com/maplibre/maplibre-react-native/commit/599e2a4d4bd85efcb628373dcf9806c2935e83bf))
- add unified requestPermissions to LocationManager ([#1138](https://github.com/maplibre/maplibre-react-native/issues/1138)) ([9700dec](https://github.com/maplibre/maplibre-react-native/commit/9700dec9db6156b7bc1b6b6cbe2da3acc2922a5e))
- add ViewAnnotation onPress ([#1371](https://github.com/maplibre/maplibre-react-native/issues/1371)) ([b89cd15](https://github.com/maplibre/maplibre-react-native/commit/b89cd15d504661e300088f21998ea1675b7644fd))
- align MapView and Camera APIs with GL JS ([#1156](https://github.com/maplibre/maplibre-react-native/issues/1156)) ([67a2a05](https://github.com/maplibre/maplibre-react-native/commit/67a2a05039092a350ef5fd6506611cab9ea7145d))
- **Android:** generate MLRNStyleFactory in kotlin ([#1439](https://github.com/maplibre/maplibre-react-native/issues/1439)) ([30d9d9b](https://github.com/maplibre/maplibre-react-native/commit/30d9d9b3aa58064dc97f07695753409a83ef26c9))
- **Android:** upgrade MapLibre Native to 12.2.3 ([#1204](https://github.com/maplibre/maplibre-react-native/issues/1204)) ([9ae2327](https://github.com/maplibre/maplibre-react-native/commit/9ae2327ecc7f23136ceb710d851f045d8ae62b76))
- **Android:** upgrade MapLibre Native to 13.0.2 ([#1437](https://github.com/maplibre/maplibre-react-native/issues/1437)) ([0a41bc8](https://github.com/maplibre/maplibre-react-native/commit/0a41bc8475487e88c6b05a6a970775a8361c573b))
- **iOS:** upgrade MapLibre Native to 6.22.1 ([#1203](https://github.com/maplibre/maplibre-react-native/issues/1203)) ([b0399f4](https://github.com/maplibre/maplibre-react-native/commit/b0399f4d226ef8c38b3ea85f8fbd4d235f426594))
- **iOS:** upgrade MapLibre Native to 6.25.0 ([#1436](https://github.com/maplibre/maplibre-react-native/issues/1436)) ([6a65a91](https://github.com/maplibre/maplibre-react-native/commit/6a65a9143ef99dc7effd768362de440b494ac4ae))
- MapProps extends ViewProps ([#1322](https://github.com/maplibre/maplibre-react-native/issues/1322)) ([70c2aed](https://github.com/maplibre/maplibre-react-native/commit/70c2aed0ee9c2b9124dbdc702e969bf7f4fd2598))
- **MapView:** require `mapStyle` prop ([#1239](https://github.com/maplibre/maplibre-react-native/issues/1239)) ([7ded0be](https://github.com/maplibre/maplibre-react-native/commit/7ded0be0fc045c7eb7c51672a566eb475d795445))
- migrate `Images` to new Architecture ([#1243](https://github.com/maplibre/maplibre-react-native/issues/1243)) ([34bfc30](https://github.com/maplibre/maplibre-react-native/commit/34bfc3062ba7ed559b65e6286c03fcfc1c54cb06))
- migrate `Layer`s and `GeoJSONSourceAnnotation` to new Architecture ([#1244](https://github.com/maplibre/maplibre-react-native/issues/1244)) ([2d3f5b9](https://github.com/maplibre/maplibre-react-native/commit/2d3f5b99d7b25735bedc05277d1b791496f2151c))
- migrate `PointAnnotation`, `MarkerView` and `Callout` to new Architecture ([#1234](https://github.com/maplibre/maplibre-react-native/issues/1234)) ([890c89c](https://github.com/maplibre/maplibre-react-native/commit/890c89cd04a8dfe91b2ce2414f2cbb6d4f1bd521))
- migrate LocationManager to new Architecture ([#1111](https://github.com/maplibre/maplibre-react-native/issues/1111)) ([0df068c](https://github.com/maplibre/maplibre-react-native/commit/0df068cdb5a8c29d3e0c419c7c79693e5a748ddc))
- migrate LogManager to new Architecture ([#1136](https://github.com/maplibre/maplibre-react-native/issues/1136)) ([3782e77](https://github.com/maplibre/maplibre-react-native/commit/3782e77d707993b5f83a1a0b1e73032b7e3eefef))
- migrate MapView & Camera to new architecture ([#861](https://github.com/maplibre/maplibre-react-native/issues/861)) ([5135a7e](https://github.com/maplibre/maplibre-react-native/commit/5135a7e64e1c950f8f2878b989aa0adb7cde9a77))
- migrate SnapshotModule to new architecture ([#828](https://github.com/maplibre/maplibre-react-native/issues/828)) ([dd56975](https://github.com/maplibre/maplibre-react-native/commit/dd569750a1984a44550ebf0c78ac7b6403928128))
- migrate Sources to new Architecture ([#1223](https://github.com/maplibre/maplibre-react-native/issues/1223)) ([b7f4753](https://github.com/maplibre/maplibre-react-native/commit/b7f4753526d1da24e3c3b0ca75a7982feb2693c3))
- migrate UserLocation to new Architecture ([#1114](https://github.com/maplibre/maplibre-react-native/issues/1114)) ([3bf31d3](https://github.com/maplibre/maplibre-react-native/commit/3bf31d3f910822a12934a0f9310820fd05014179))
- **NetworkManager:** extract from MLRNModule and migrate to new Architecture ([#1186](https://github.com/maplibre/maplibre-react-native/issues/1186)) ([336e775](https://github.com/maplibre/maplibre-react-native/commit/336e775c5b13f47030c5d43b3c5a5927b3917bd0))
- **OfflineManager:** migrate to new Architecture ([#1184](https://github.com/maplibre/maplibre-react-native/issues/1184)) ([e9da813](https://github.com/maplibre/maplibre-react-native/commit/e9da813316ce096ed710c005813e7262344d2805))
- release v11 ([#1452](https://github.com/maplibre/maplibre-react-native/issues/1452)) ([6c54d75](https://github.com/maplibre/maplibre-react-native/commit/6c54d758641186183dab14e00776b62405e11031))
- remove deprecated exports, props and token functions ([#854](https://github.com/maplibre/maplibre-react-native/issues/854)) ([9f8fe1a](https://github.com/maplibre/maplibre-react-native/commit/9f8fe1a7c8920f5135e7c4550d6b7201c22f5edf))
- rename `Map`, `Marker`, `ViewAnnotation` and `LayerAnnotation` ([#1269](https://github.com/maplibre/maplibre-react-native/issues/1269)) ([3338a1b](https://github.com/maplibre/maplibre-react-native/commit/3338a1ba3146ac57d86dba4d79e9164b55d7f53f))
- rename `ShapeSource` to `GeoJSONSource` ([#1238](https://github.com/maplibre/maplibre-react-native/issues/1238)) ([ffae945](https://github.com/maplibre/maplibre-react-native/commit/ffae94578c5112616125b29dff3c5d1a040e68ed))
- rename SnaptshotManager to StaticMapManager ([#1091](https://github.com/maplibre/maplibre-react-native/issues/1091)) ([b84b9f6](https://github.com/maplibre/maplibre-react-native/commit/b84b9f6748c2a2b5aeaf24aea2bd107fefeb82ba))
- rename ViewAnnoation onSelect and onDeselect ([#1380](https://github.com/maplibre/maplibre-react-native/issues/1380)) ([aeb9dbc](https://github.com/maplibre/maplibre-react-native/commit/aeb9dbcafe66cdd0f20a08fc36958b37d8bd0788))
- replace Light component with light prop on MapView ([#1097](https://github.com/maplibre/maplibre-react-native/issues/1097)) ([0dc781d](https://github.com/maplibre/maplibre-react-native/commit/0dc781de80537614d79d5dd4a6ddefd1f0cc3a34))
- separate touchZoom, doubleTapZoom and doubleTapHoldZoom ([#1401](https://github.com/maplibre/maplibre-react-native/issues/1401)) ([05b139c](https://github.com/maplibre/maplibre-react-native/commit/05b139c22d231f447a76888697829a650236880b))
- **ShapeSource:** migrate to new Architecture ([#1182](https://github.com/maplibre/maplibre-react-native/issues/1182)) ([2e0e4e7](https://github.com/maplibre/maplibre-react-native/commit/2e0e4e78f84a1bcc18600d6b4993cbe6c8f7f97d))
- upgrade Android native dependencies ([#858](https://github.com/maplibre/maplibre-react-native/issues/858)) ([50fbf7c](https://github.com/maplibre/maplibre-react-native/commit/50fbf7cc1fd7caee04c45d7a45eff5f2f606ac2e))
- upgrade MapLibre Native Android 11.10.1 ([#857](https://github.com/maplibre/maplibre-react-native/issues/857)) ([c235ae8](https://github.com/maplibre/maplibre-react-native/commit/c235ae8598740a515db0dc7edaf32f73530c7a52))
- upgrade MapLibre Native iOS 6.14.0 ([#855](https://github.com/maplibre/maplibre-react-native/issues/855)) ([4f9bbdc](https://github.com/maplibre/maplibre-react-native/commit/4f9bbdce0410090c68d15042e225b2cb6e126749))
- use maplibre-gl-style-spec types ([#1270](https://github.com/maplibre/maplibre-react-native/issues/1270)) ([2fc3b15](https://github.com/maplibre/maplibre-react-native/commit/2fc3b15ead064c150079aa0cb6d49bdd5e76426a))

### BREAKING CHANGES

> [!IMPORTANT]
> Please follow the [v11 migration guide](https://github.com/maplibre/maplibre-react-native/blob/main/docs/content/setup/migrations/v11.md) for all breaking changes and how to upgrade.

- **New architecture only** — React Native old architecture (Paper/Bridge) is no longer supported
- `MapView` renamed to `Map`
- `ShapeSource` renamed to `GeoJSONSource`; `url`/`shape` props unified into `data`
- `Annotation` renamed to `LayerAnnotation`; `style`/`icon` props removed
- `PointAnnotation` renamed to `ViewAnnotation`; `onSelected`/`onDeselected` renamed to `onSelect`/`onDeselect`
- `Light` component removed — use `light` prop on `Map` instead
- `UserLocation renderMode="native"` removed — use `<NativeUserLocation />` instead
- Specific layer components (`FillLayer`, `LineLayer`, `CircleLayer`, etc.) consolidated into a single `<Layer type="..." />` component; `style` prop deprecated in favor of `paint`/`layout`
- Props renamed to align with MapLibre GL JS (e.g. `centerCoordinate` → `center`, `zoomLevel` → `zoom`, `sourceID` → `source`, `belowLayerID` → `beforeId`)
- Event payloads moved to `event.nativeEvent` following the `NativeSyntheticEvent` pattern
- `Camera`: `defaultSettings` → `initialViewState`; follow props (`followUserLocation`, `followUserMode`, etc.) replaced by `trackUserLocation`; `CameraAnimationMode` → `CameraEasing`
- `SnapshotManager` renamed to `StaticMapManager`
- `Logging` renamed to `LogManager`; `setLogCallback` → `onLog`; `LogLevel.warning` → `warn`
- `MLRNModule` removed — network methods moved to `TransformRequestManager`/`NetworkManager`; `setAccessToken`/`getAccessToken` removed
- `OfflineManager`: packs identified by auto-generated `id` instead of `name`; `createPack` options restructured; `subscribe`/`unsubscribe` → `addListener`/`removeListener`
- `UserLocation`: `onUpdate` removed — use new `useCurrentPosition` hook instead
- `LocationManager`: `requestAndroidPermissions` removed — use `LocationManager.requestPermissions()` instead; `Location` type renamed to `GeolocationPosition`
- Android `Map` now uses `GLSurfaceView` by default instead of `TextureView`

# [11.0.0-beta.31](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.30...v11.0.0-beta.31) (2026-04-15)

### Features

- **Android:** generate MLRNStyleFactory in kotlin ([#1439](https://github.com/maplibre/maplibre-react-native/issues/1439)) ([30d9d9b](https://github.com/maplibre/maplibre-react-native/commit/30d9d9b3aa58064dc97f07695753409a83ef26c9))

# [11.0.0-beta.30](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.29...v11.0.0-beta.30) (2026-04-10)

### Features

- **Android:** upgrade MapLibre Native to 13.0.2 ([#1437](https://github.com/maplibre/maplibre-react-native/issues/1437)) ([0a41bc8](https://github.com/maplibre/maplibre-react-native/commit/0a41bc8475487e88c6b05a6a970775a8361c573b))
- **iOS:** upgrade MapLibre Native to 6.25.0 ([#1436](https://github.com/maplibre/maplibre-react-native/issues/1436)) ([6a65a91](https://github.com/maplibre/maplibre-react-native/commit/6a65a9143ef99dc7effd768362de440b494ac4ae))

# [11.0.0-beta.29](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.28...v11.0.0-beta.29) (2026-04-10)

### Bug Fixes

- **ios:** preserve native annotation drag for custom view annotations ([#1420](https://github.com/maplibre/maplibre-react-native/issues/1420)) ([fb24424](https://github.com/maplibre/maplibre-react-native/commit/fb244241eea08e16b7af3eccec3580b05bce7ee5))

# [11.0.0-beta.28](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.27...v11.0.0-beta.28) (2026-04-10)

### Bug Fixes

- **Android:** keep MapLibre.getInstance from module ([#1435](https://github.com/maplibre/maplibre-react-native/issues/1435)) ([7465fea](https://github.com/maplibre/maplibre-react-native/commit/7465fea213705be39e96644150be387cd09b73e6))

# [11.0.0-beta.27](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.26...v11.0.0-beta.27) (2026-04-09)

### Bug Fixes

- **Android:** call MapLibre.getInstance from createViewInstance ([#1433](https://github.com/maplibre/maplibre-react-native/issues/1433)) ([6bb8b6b](https://github.com/maplibre/maplibre-react-native/commit/6bb8b6b595d647c55f74d054b118a722dc22d2df))

# [11.0.0-beta.26](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.25...v11.0.0-beta.26) (2026-04-09)

### Bug Fixes

- **iOS:** offline pack migration wait to be loaded ([#1434](https://github.com/maplibre/maplibre-react-native/issues/1434)) ([7636772](https://github.com/maplibre/maplibre-react-native/commit/7636772c3efc069dc8d042245261f8d97a40eb3e))

# [11.0.0-beta.25](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.24...v11.0.0-beta.25) (2026-04-02)

### Bug Fixes

- **Android:** initial attribution position ([#1416](https://github.com/maplibre/maplibre-react-native/issues/1416)) ([0b357db](https://github.com/maplibre/maplibre-react-native/commit/0b357db339aedffdc90029d6d3b46ada0d839ced))

# [11.0.0-beta.24](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.23...v11.0.0-beta.24) (2026-03-31)

### Bug Fixes

- add getAnimatableRef for reanimated v4 compatibility ([#1404](https://github.com/maplibre/maplibre-react-native/issues/1404)) ([c966818](https://github.com/maplibre/maplibre-react-native/commit/c966818f7f0071660c87926eec4c7782677eadd8))

# [11.0.0-beta.23](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.22...v11.0.0-beta.23) (2026-03-30)

### Bug Fixes

- **iOS:** add PBXShellScriptBuildPhase once ([#1403](https://github.com/maplibre/maplibre-react-native/issues/1403)) ([1d44333](https://github.com/maplibre/maplibre-react-native/commit/1d4433370c4f5e13a9d8dbfc5376427a12d64751))

# [11.0.0-beta.22](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.21...v11.0.0-beta.22) (2026-03-29)

### Features

- separate touchZoom, doubleTapZoom and doubleTapHoldZoom ([#1401](https://github.com/maplibre/maplibre-react-native/issues/1401)) ([05b139c](https://github.com/maplibre/maplibre-react-native/commit/05b139c22d231f447a76888697829a650236880b))

### BREAKING CHANGES

- remove touchAndDoubleTapZoom

# [11.0.0-beta.21](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.20...v11.0.0-beta.21) (2026-03-29)

### Bug Fixes

- **Android:** add safe area insets to Map ornaments ([#1400](https://github.com/maplibre/maplibre-react-native/issues/1400)) ([ae41fca](https://github.com/maplibre/maplibre-react-native/commit/ae41fca2a844a6b09e76ab7d818912a3f82613ee))

# [11.0.0-beta.20](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.19...v11.0.0-beta.20) (2026-03-29)

### Features

- add TransformRequestManager ([#1397](https://github.com/maplibre/maplibre-react-native/issues/1397)) ([599e2a4](https://github.com/maplibre/maplibre-react-native/commit/599e2a4d4bd85efcb628373dcf9806c2935e83bf))

### BREAKING CHANGES

- moved header functions to TransformRequestManager

# [11.0.0-beta.19](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.18...v11.0.0-beta.19) (2026-03-23)

### Features

- add Marker onPress ([#1386](https://github.com/maplibre/maplibre-react-native/issues/1386)) ([c7b6714](https://github.com/maplibre/maplibre-react-native/commit/c7b6714b94468882cc11b429498ac683690ce98e))
- add scale bar support ([#1382](https://github.com/maplibre/maplibre-react-native/issues/1382)) ([86fb5b1](https://github.com/maplibre/maplibre-react-native/commit/86fb5b138c2d9403f7aff969e38fa030790f7936))

# [11.0.0-beta.18](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.17...v11.0.0-beta.18) (2026-03-22)

### Bug Fixes

- **Android:** Map memory leak ([#1384](https://github.com/maplibre/maplibre-react-native/issues/1384)) ([d416bca](https://github.com/maplibre/maplibre-react-native/commit/d416bca86074d940961242ee7b05ad71b524d6e7))

# [11.0.0-beta.17](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.16...v11.0.0-beta.17) (2026-03-22)

### Features

- rename ViewAnnoation onSelect and onDeselect ([#1380](https://github.com/maplibre/maplibre-react-native/issues/1380)) ([aeb9dbc](https://github.com/maplibre/maplibre-react-native/commit/aeb9dbcafe66cdd0f20a08fc36958b37d8bd0788))

### BREAKING CHANGES

- rename ViewAnnoation onSelect and onDeselect

# [11.0.0-beta.16](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.15...v11.0.0-beta.16) (2026-03-22)

### Bug Fixes

- **Android:** emit onRegionIsChanging from Map for double tap zoom ([#1379](https://github.com/maplibre/maplibre-react-native/issues/1379)) ([c51afa3](https://github.com/maplibre/maplibre-react-native/commit/c51afa30b98c4697d75dacb07496ece01d03931d))

# [11.0.0-beta.15](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.14...v11.0.0-beta.15) (2026-03-21)

### Bug Fixes

- **Android:** pausing OfflinePack ([#1378](https://github.com/maplibre/maplibre-react-native/issues/1378)) ([3270665](https://github.com/maplibre/maplibre-react-native/commit/3270665b4f536516df03817cdfc3ed2dba1f4ec3))

# [11.0.0-beta.14](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.13...v11.0.0-beta.14) (2026-03-21)

### Bug Fixes

- **Android:** remove Marker disableClippingRecursively ([#1377](https://github.com/maplibre/maplibre-react-native/issues/1377)) ([66df5ef](https://github.com/maplibre/maplibre-react-native/commit/66df5ef995a248cde2ecd731cb694dc1e5a51137))

# [11.0.0-beta.13](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.12...v11.0.0-beta.13) (2026-03-21)

### Features

- add ViewAnnotation onPress ([#1371](https://github.com/maplibre/maplibre-react-native/issues/1371)) ([b89cd15](https://github.com/maplibre/maplibre-react-native/commit/b89cd15d504661e300088f21998ea1675b7644fd))

# [11.0.0-beta.12](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.11...v11.0.0-beta.12) (2026-03-13)

### Bug Fixes

- **iOS:** remove Bridge usage for fetching images ([#1361](https://github.com/maplibre/maplibre-react-native/issues/1361)) ([ef3ff14](https://github.com/maplibre/maplibre-react-native/commit/ef3ff145ea9b2bbb0ad253d1ac404f2f8d806b71))

# [11.0.0-beta.11](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.10...v11.0.0-beta.11) (2026-03-11)

### Bug Fixes

- align ViewAnnotation selection behavior ([#1325](https://github.com/maplibre/maplibre-react-native/issues/1325)) ([ec2bb87](https://github.com/maplibre/maplibre-react-native/commit/ec2bb87dc5a7b5f9689cd83971ae1a32a19c9465))

# [11.0.0-beta.10](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.9...v11.0.0-beta.10) (2026-02-23)

### Bug Fixes

- **Android:** revert location engine to default ([#1324](https://github.com/maplibre/maplibre-react-native/issues/1324)) ([61e5f40](https://github.com/maplibre/maplibre-react-native/commit/61e5f403ecaa666d9f6a827c4ebc4b5d7cf49da7))
- make ViewAnnotation and Marker compatible with reanimated v4 ([#1326](https://github.com/maplibre/maplibre-react-native/issues/1326)) ([8ecc4a6](https://github.com/maplibre/maplibre-react-native/commit/8ecc4a67d3fdf06dc65c91e89fbf9f4be67394c3))

### Features

- MapProps extends ViewProps ([#1322](https://github.com/maplibre/maplibre-react-native/issues/1322)) ([70c2aed](https://github.com/maplibre/maplibre-react-native/commit/70c2aed0ee9c2b9124dbdc702e969bf7f4fd2598))

# [11.0.0-beta.9](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.8...v11.0.0-beta.9) (2026-02-21)

### Bug Fixes

- **iOS:** fully reset Camera on recycle ([#1318](https://github.com/maplibre/maplibre-react-native/issues/1318)) ([954a0c2](https://github.com/maplibre/maplibre-react-native/commit/954a0c241ce82ac41d1c90b4f22af1b171f0764d))
- **iOS:** fully reset Layer on recycle ([#1319](https://github.com/maplibre/maplibre-react-native/issues/1319)) ([d720afa](https://github.com/maplibre/maplibre-react-native/commit/d720afa10ddb3fa9b55ace257e7eb3ac7cd1ed80))

# [11.0.0-beta.8](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.7...v11.0.0-beta.8) (2026-02-21)

### Bug Fixes

- **Android:** don't propagate Marker onPress to Map ([#1317](https://github.com/maplibre/maplibre-react-native/issues/1317)) ([64705a1](https://github.com/maplibre/maplibre-react-native/commit/64705a15c03cafe8d8de55135929ada2261fffb6))
- **Android:** Marker anchor ([#1316](https://github.com/maplibre/maplibre-react-native/issues/1316)) ([80d01b6](https://github.com/maplibre/maplibre-react-native/commit/80d01b6a47bab50cbf1c267f597b697adfd3354f))

# [11.0.0-beta.7](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.6...v11.0.0-beta.7) (2026-02-21)

### Bug Fixes

- **iOS:** Marker anchor center and top-left ([#1301](https://github.com/maplibre/maplibre-react-native/issues/1301)) ([25689c8](https://github.com/maplibre/maplibre-react-native/commit/25689c878c0d1f563d1c913270a69ad6c3d17b6c))
- upgrade @maplibre/maplibre-gl-style-spec to 24.4.1 ([#1314](https://github.com/maplibre/maplibre-react-native/issues/1314)) ([753ce87](https://github.com/maplibre/maplibre-react-native/commit/753ce874d4c6285248237167040588229400ccfe))

# [11.0.0-beta.6](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.5...v11.0.0-beta.6) (2026-02-12)

### Bug Fixes

- make Marker and ViewAnnotation compatible with reanimated ([#1299](https://github.com/maplibre/maplibre-react-native/issues/1299)) ([7e9b1a4](https://github.com/maplibre/maplibre-react-native/commit/7e9b1a4062ebd2d1fdc3de34e0489d7e9437a13d))

# [11.0.0-beta.5](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.4...v11.0.0-beta.5) (2026-02-09)

### Bug Fixes

- **iOS:** Map.project align order of longitude, latitude ([#1288](https://github.com/maplibre/maplibre-react-native/issues/1288)) ([824e6f1](https://github.com/maplibre/maplibre-react-native/commit/824e6f1335a644fffeaf875d7ece2fac96d1b1e9))

# [11.0.0-beta.4](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.3...v11.0.0-beta.4) (2026-02-09)

### Bug Fixes

- **Layer:** warn only once about deprecations and remove interal usage ([#1284](https://github.com/maplibre/maplibre-react-native/issues/1284)) ([4707c0d](https://github.com/maplibre/maplibre-react-native/commit/4707c0d5ee5a80545fb8d699dacc61b8f672ec5c))

# [11.0.0-beta.3](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.2...v11.0.0-beta.3) (2026-02-08)

### Bug Fixes

- **Android:** uniformly apply pixel density to events ([#1280](https://github.com/maplibre/maplibre-react-native/issues/1280)) ([5bf1c08](https://github.com/maplibre/maplibre-react-native/commit/5bf1c081ab9b8e82fe2e1130e1b5474e62a321d2))

# [11.0.0-beta.2](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-beta.1...v11.0.0-beta.2) (2026-02-08)

### Bug Fixes

- **AnimatedPoint:** don’t shadow \_listeners ([#1283](https://github.com/maplibre/maplibre-react-native/issues/1283)) ([172f9dc](https://github.com/maplibre/maplibre-react-native/commit/172f9dcbd4a0e1662bc997313e01237e9b61e1b9))

# [11.0.0-beta.1](https://github.com/maplibre/maplibre-react-native/compare/v10.4.2...v11.0.0-beta.1) (2026-02-06)

### Bug Fixes

- **Android:** dynamic ornament position updates ([#1278](https://github.com/maplibre/maplibre-react-native/issues/1278)) ([f8ee83f](https://github.com/maplibre/maplibre-react-native/commit/f8ee83facce2e043512aeb327f0240362f396be2))
- **android:** MapView onPress structure ([#1178](https://github.com/maplibre/maplibre-react-native/issues/1178)) ([1292ef9](https://github.com/maplibre/maplibre-react-native/commit/1292ef9a37821ce5a43c2dba8cc31f8ae9cfe81a))
- **Android:** MapView region change events center ([#1183](https://github.com/maplibre/maplibre-react-native/issues/1183)) ([c5ab2a0](https://github.com/maplibre/maplibre-react-native/commit/c5ab2a0f33c817ecf4711db256f0fbd9351bdd28))
- **android:** resolve takeSnap with uri directly ([#1092](https://github.com/maplibre/maplibre-react-native/issues/1092)) ([d26e47b](https://github.com/maplibre/maplibre-react-native/commit/d26e47b71363399a37bc1e8071212b64805a2363))
- Camera onTrackUserLocationChange null value ([#1113](https://github.com/maplibre/maplibre-react-native/issues/1113)) ([728368c](https://github.com/maplibre/maplibre-react-native/commit/728368c8f583daf7a4f92f19a0444eb944da47db))
- export MLRNCustomHeaders from Pods ([#1052](https://github.com/maplibre/maplibre-react-native/issues/1052)) ([6505766](https://github.com/maplibre/maplibre-react-native/commit/6505766d78ee7e1a5f02c2eef5f7f417a3579f31))
- FollyConvert.h imports for static linking ([#1262](https://github.com/maplibre/maplibre-react-native/issues/1262)) ([814481d](https://github.com/maplibre/maplibre-react-native/commit/814481dc702e4955f1df29a4cac12691a9e93ff8))
- **GeoJSONSource:** clearing clusterProperties ([#1252](https://github.com/maplibre/maplibre-react-native/issues/1252)) ([0a46e4a](https://github.com/maplibre/maplibre-react-native/commit/0a46e4adc86ab32c061bfbec88b6a4088a59ca2e))
- **GeoJSONSource:** using url as data ([#1242](https://github.com/maplibre/maplibre-react-native/issues/1242)) ([a018f52](https://github.com/maplibre/maplibre-react-native/commit/a018f523d07a3ca1fc0646bda8e4b37c295e2ae3))
- **Images:** unwrap event payload ([#1207](https://github.com/maplibre/maplibre-react-native/issues/1207)) ([e810b07](https://github.com/maplibre/maplibre-react-native/commit/e810b07878d9e90da8ac8d2db3b9a98e0793c0a2))
- **iOS:** handle NSNull in style prop to prevent crash ([#1277](https://github.com/maplibre/maplibre-react-native/issues/1277)) ([4f6bb68](https://github.com/maplibre/maplibre-react-native/commit/4f6bb684f3c4a002dfb03dc0ed101ec170129bc2))
- **iOS:** ImageSource load initial local url ([#1263](https://github.com/maplibre/maplibre-react-native/issues/1263)) ([e0e4710](https://github.com/maplibre/maplibre-react-native/commit/e0e471001f4014ffce6a5e11bc7a64a4185777a4))
- **ios:** MapView methods references ([#1129](https://github.com/maplibre/maplibre-react-native/issues/1129)) ([39a7d94](https://github.com/maplibre/maplibre-react-native/commit/39a7d94c6ddc35f21bf82eaf8ae3881f11d7955b))
- **iOS:** reset Camera initialViewState for recycle ([#1264](https://github.com/maplibre/maplibre-react-native/issues/1264)) ([d393d05](https://github.com/maplibre/maplibre-react-native/commit/d393d056c27b90a9688e20666db789f96502c93e))
- make MapView fill parent ([#1110](https://github.com/maplibre/maplibre-react-native/issues/1110)) ([c21197e](https://github.com/maplibre/maplibre-react-native/commit/c21197e3e825c3ec2ae5851c9882d035606c8d41))
- MapView contentInset optionals on Android ([#1090](https://github.com/maplibre/maplibre-react-native/issues/1090)) ([0a3481a](https://github.com/maplibre/maplibre-react-native/commit/0a3481ac70bcad07a7af9e6107acb3d36ef06809))
- MapView project and unproject results ([#1141](https://github.com/maplibre/maplibre-react-native/issues/1141)) ([a00570a](https://github.com/maplibre/maplibre-react-native/commit/a00570ad1dbf03634c993148c7fa8744a8384c4e))
- **MapView:** onPress bubbles from Sources ([#1211](https://github.com/maplibre/maplibre-react-native/issues/1211)) ([d7dee4b](https://github.com/maplibre/maplibre-react-native/commit/d7dee4bfe1d372ad49d4872cf5c901ccfce6541e))
- **MapView:** use codegen for AndroidTextureMapView ([#1210](https://github.com/maplibre/maplibre-react-native/issues/1210)) ([848d3b3](https://github.com/maplibre/maplibre-react-native/commit/848d3b3caf65e58e0342ecc7899fba3c82e4be01))
- **OfflineManager:** remove payload wrapper from events ([#1181](https://github.com/maplibre/maplibre-react-native/issues/1181)) ([4258aef](https://github.com/maplibre/maplibre-react-native/commit/4258aefe6d3c5380f684a1c0778d0825f4ce3494))

### Features

- add `compassHiddenFacingNorth` to `MapView` ([#1232](https://github.com/maplibre/maplibre-react-native/issues/1232)) ([ad7c24c](https://github.com/maplibre/maplibre-react-native/commit/ad7c24cc0c7f49469a52bb7355acc50a39299bf7))
- add unified requestPermissions to LocationManager ([#1138](https://github.com/maplibre/maplibre-react-native/issues/1138)) ([9700dec](https://github.com/maplibre/maplibre-react-native/commit/9700dec9db6156b7bc1b6b6cbe2da3acc2922a5e))
- align MapView and Camera APIs with GL JS ([#1156](https://github.com/maplibre/maplibre-react-native/issues/1156)) ([67a2a05](https://github.com/maplibre/maplibre-react-native/commit/67a2a05039092a350ef5fd6506611cab9ea7145d))
- **Android:** upgrade MapLibre Native to 12.2.3 ([#1204](https://github.com/maplibre/maplibre-react-native/issues/1204)) ([9ae2327](https://github.com/maplibre/maplibre-react-native/commit/9ae2327ecc7f23136ceb710d851f045d8ae62b76))
- **iOS:** upgrade MapLibre Native to 6.22.1 ([#1203](https://github.com/maplibre/maplibre-react-native/issues/1203)) ([b0399f4](https://github.com/maplibre/maplibre-react-native/commit/b0399f4d226ef8c38b3ea85f8fbd4d235f426594))
- **MapView:** require `mapStyle` prop ([#1239](https://github.com/maplibre/maplibre-react-native/issues/1239)) ([7ded0be](https://github.com/maplibre/maplibre-react-native/commit/7ded0be0fc045c7eb7c51672a566eb475d795445))
- migrate `Images` to new Architecture ([#1243](https://github.com/maplibre/maplibre-react-native/issues/1243)) ([34bfc30](https://github.com/maplibre/maplibre-react-native/commit/34bfc3062ba7ed559b65e6286c03fcfc1c54cb06))
- migrate `Layer`s and `GeoJSONSourceAnnotation` to new Architecture ([#1244](https://github.com/maplibre/maplibre-react-native/issues/1244)) ([2d3f5b9](https://github.com/maplibre/maplibre-react-native/commit/2d3f5b99d7b25735bedc05277d1b791496f2151c))
- migrate `PointAnnotation`, `MarkerView` and `Callout` to new Architecture ([#1234](https://github.com/maplibre/maplibre-react-native/issues/1234)) ([890c89c](https://github.com/maplibre/maplibre-react-native/commit/890c89cd04a8dfe91b2ce2414f2cbb6d4f1bd521))
- migrate LocationManager to new Architecture ([#1111](https://github.com/maplibre/maplibre-react-native/issues/1111)) ([0df068c](https://github.com/maplibre/maplibre-react-native/commit/0df068cdb5a8c29d3e0c419c7c79693e5a748ddc))
- migrate LogManager to new Architecture ([#1136](https://github.com/maplibre/maplibre-react-native/issues/1136)) ([3782e77](https://github.com/maplibre/maplibre-react-native/commit/3782e77d707993b5f83a1a0b1e73032b7e3eefef))
- migrate MapView & Camera to new architecture ([#861](https://github.com/maplibre/maplibre-react-native/issues/861)) ([5135a7e](https://github.com/maplibre/maplibre-react-native/commit/5135a7e64e1c950f8f2878b989aa0adb7cde9a77))
- migrate SnapshotModule to new architecture ([#828](https://github.com/maplibre/maplibre-react-native/issues/828)) ([dd56975](https://github.com/maplibre/maplibre-react-native/commit/dd569750a1984a44550ebf0c78ac7b6403928128))
- migrate Sources to new Architecture ([#1223](https://github.com/maplibre/maplibre-react-native/issues/1223)) ([b7f4753](https://github.com/maplibre/maplibre-react-native/commit/b7f4753526d1da24e3c3b0ca75a7982feb2693c3))
- migrate UserLocation to new Architecture ([#1114](https://github.com/maplibre/maplibre-react-native/issues/1114)) ([3bf31d3](https://github.com/maplibre/maplibre-react-native/commit/3bf31d3f910822a12934a0f9310820fd05014179))
- **NetworkManager:** extract from MLRNModule and migrate to new Architecture ([#1186](https://github.com/maplibre/maplibre-react-native/issues/1186)) ([336e775](https://github.com/maplibre/maplibre-react-native/commit/336e775c5b13f47030c5d43b3c5a5927b3917bd0))
- **OfflineManager:** migrate to new Architecture ([#1184](https://github.com/maplibre/maplibre-react-native/issues/1184)) ([e9da813](https://github.com/maplibre/maplibre-react-native/commit/e9da813316ce096ed710c005813e7262344d2805))
- remove deprecated exports, props and token functions ([#854](https://github.com/maplibre/maplibre-react-native/issues/854)) ([9f8fe1a](https://github.com/maplibre/maplibre-react-native/commit/9f8fe1a7c8920f5135e7c4550d6b7201c22f5edf))
- rename `Map`, `Marker`, `ViewAnnotation` and `LayerAnnotation` ([#1269](https://github.com/maplibre/maplibre-react-native/issues/1269)) ([3338a1b](https://github.com/maplibre/maplibre-react-native/commit/3338a1ba3146ac57d86dba4d79e9164b55d7f53f))
- rename `ShapeSource` to `GeoJSONSource` ([#1238](https://github.com/maplibre/maplibre-react-native/issues/1238)) ([ffae945](https://github.com/maplibre/maplibre-react-native/commit/ffae94578c5112616125b29dff3c5d1a040e68ed))
- rename SnaptshotManager to StaticMapManager ([#1091](https://github.com/maplibre/maplibre-react-native/issues/1091)) ([b84b9f6](https://github.com/maplibre/maplibre-react-native/commit/b84b9f6748c2a2b5aeaf24aea2bd107fefeb82ba))
- replace Light component with light prop on MapView ([#1097](https://github.com/maplibre/maplibre-react-native/issues/1097)) ([0dc781d](https://github.com/maplibre/maplibre-react-native/commit/0dc781de80537614d79d5dd4a6ddefd1f0cc3a34))
- **ShapeSource:** migrate to new Architecture ([#1182](https://github.com/maplibre/maplibre-react-native/issues/1182)) ([2e0e4e7](https://github.com/maplibre/maplibre-react-native/commit/2e0e4e78f84a1bcc18600d6b4993cbe6c8f7f97d))
- upgrade Android native dependencies ([#858](https://github.com/maplibre/maplibre-react-native/issues/858)) ([50fbf7c](https://github.com/maplibre/maplibre-react-native/commit/50fbf7cc1fd7caee04c45d7a45eff5f2f606ac2e))
- upgrade MapLibre Native Android 11.10.1 ([#857](https://github.com/maplibre/maplibre-react-native/issues/857)) ([c235ae8](https://github.com/maplibre/maplibre-react-native/commit/c235ae8598740a515db0dc7edaf32f73530c7a52))
- upgrade MapLibre Native iOS 6.14.0 ([#855](https://github.com/maplibre/maplibre-react-native/issues/855)) ([4f9bbdc](https://github.com/maplibre/maplibre-react-native/commit/4f9bbdce0410090c68d15042e225b2cb6e126749))
- use maplibre-gl-style-spec types ([#1270](https://github.com/maplibre/maplibre-react-native/issues/1270)) ([2fc3b15](https://github.com/maplibre/maplibre-react-native/commit/2fc3b15ead064c150079aa0cb6d49bdd5e76426a))

### BREAKING CHANGES

- replace Light component with light prop on MapView
- Remove default index export, lower case module exports, `units` prop from `AnimatedRouteCoordinatesArray` and `setAccessToken`/`getAccessToken` methods from `MLRNModule`
- remove support for old architecture

# [11.0.0-alpha.47](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.46...v11.0.0-alpha.47) (2026-02-06)

### Bug Fixes

- **Android:** dynamic ornament position updates ([#1278](https://github.com/maplibre/maplibre-react-native/issues/1278)) ([f8ee83f](https://github.com/maplibre/maplibre-react-native/commit/f8ee83facce2e043512aeb327f0240362f396be2))

# [11.0.0-alpha.46](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.45...v11.0.0-alpha.46) (2026-02-05)

### Features

- use maplibre-gl-style-spec types ([#1270](https://github.com/maplibre/maplibre-react-native/issues/1270)) ([2fc3b15](https://github.com/maplibre/maplibre-react-native/commit/2fc3b15ead064c150079aa0cb6d49bdd5e76426a))

# [11.0.0-alpha.45](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.44...v11.0.0-alpha.45) (2026-02-04)

### Bug Fixes

- **iOS:** handle NSNull in style prop to prevent crash ([#1277](https://github.com/maplibre/maplibre-react-native/issues/1277)) ([4f6bb68](https://github.com/maplibre/maplibre-react-native/commit/4f6bb684f3c4a002dfb03dc0ed101ec170129bc2))

# [11.0.0-alpha.44](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.43...v11.0.0-alpha.44) (2026-02-04)

### Features

- rename `Map`, `Marker`, `ViewAnnotation` and `LayerAnnotation` ([#1269](https://github.com/maplibre/maplibre-react-native/issues/1269)) ([3338a1b](https://github.com/maplibre/maplibre-react-native/commit/3338a1ba3146ac57d86dba4d79e9164b55d7f53f))

# [11.0.0-alpha.43](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.42...v11.0.0-alpha.43) (2026-02-03)

### Features

- migrate `PointAnnotation`, `MarkerView` and `Callout` to new Architecture ([#1234](https://github.com/maplibre/maplibre-react-native/issues/1234)) ([890c89c](https://github.com/maplibre/maplibre-react-native/commit/890c89cd04a8dfe91b2ce2414f2cbb6d4f1bd521))

# [11.0.0-alpha.42](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.41...v11.0.0-alpha.42) (2026-02-01)

### Bug Fixes

- **iOS:** reset Camera initialViewState for recycle ([#1264](https://github.com/maplibre/maplibre-react-native/issues/1264)) ([d393d05](https://github.com/maplibre/maplibre-react-native/commit/d393d056c27b90a9688e20666db789f96502c93e))

# [11.0.0-alpha.41](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.40...v11.0.0-alpha.41) (2026-02-01)

### Bug Fixes

- **iOS:** ImageSource load initial local url ([#1263](https://github.com/maplibre/maplibre-react-native/issues/1263)) ([e0e4710](https://github.com/maplibre/maplibre-react-native/commit/e0e471001f4014ffce6a5e11bc7a64a4185777a4))

# [11.0.0-alpha.40](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.39...v11.0.0-alpha.40) (2026-01-31)

### Features

- migrate `Layer`s and `GeoJSONSourceAnnotation` to new Architecture ([#1244](https://github.com/maplibre/maplibre-react-native/issues/1244)) ([2d3f5b9](https://github.com/maplibre/maplibre-react-native/commit/2d3f5b99d7b25735bedc05277d1b791496f2151c))

# [11.0.0-alpha.39](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.38...v11.0.0-alpha.39) (2026-01-30)

### Bug Fixes

- FollyConvert.h imports for static linking ([#1262](https://github.com/maplibre/maplibre-react-native/issues/1262)) ([814481d](https://github.com/maplibre/maplibre-react-native/commit/814481dc702e4955f1df29a4cac12691a9e93ff8))

# [11.0.0-alpha.38](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.37...v11.0.0-alpha.38) (2026-01-28)

### Bug Fixes

- **GeoJSONSource:** clearing clusterProperties ([#1252](https://github.com/maplibre/maplibre-react-native/issues/1252)) ([0a46e4a](https://github.com/maplibre/maplibre-react-native/commit/0a46e4adc86ab32c061bfbec88b6a4088a59ca2e))

### Features

- migrate `Images` to new Architecture ([#1243](https://github.com/maplibre/maplibre-react-native/issues/1243)) ([34bfc30](https://github.com/maplibre/maplibre-react-native/commit/34bfc3062ba7ed559b65e6286c03fcfc1c54cb06))

# [11.0.0-alpha.37](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.36...v11.0.0-alpha.37) (2026-01-24)

### Bug Fixes

- **GeoJSONSource:** using url as data ([#1242](https://github.com/maplibre/maplibre-react-native/issues/1242)) ([a018f52](https://github.com/maplibre/maplibre-react-native/commit/a018f523d07a3ca1fc0646bda8e4b37c295e2ae3))

### Features

- rename SnaptshotManager to StaticMapManager ([#1091](https://github.com/maplibre/maplibre-react-native/issues/1091)) ([b84b9f6](https://github.com/maplibre/maplibre-react-native/commit/b84b9f6748c2a2b5aeaf24aea2bd107fefeb82ba))

# [11.0.0-alpha.36](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.35...v11.0.0-alpha.36) (2026-01-23)

### Features

- rename `ShapeSource` to `GeoJSONSource` ([#1238](https://github.com/maplibre/maplibre-react-native/issues/1238)) ([ffae945](https://github.com/maplibre/maplibre-react-native/commit/ffae94578c5112616125b29dff3c5d1a040e68ed))

# [11.0.0-alpha.35](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.34...v11.0.0-alpha.35) (2026-01-23)

### Features

- **MapView:** require `mapStyle` prop ([#1239](https://github.com/maplibre/maplibre-react-native/issues/1239)) ([7ded0be](https://github.com/maplibre/maplibre-react-native/commit/7ded0be0fc045c7eb7c51672a566eb475d795445))

# [11.0.0-alpha.34](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.33...v11.0.0-alpha.34) (2026-01-23)

### Features

- **NetworkManager:** extract from MLRNModule and migrate to new Architecture ([#1186](https://github.com/maplibre/maplibre-react-native/issues/1186)) ([336e775](https://github.com/maplibre/maplibre-react-native/commit/336e775c5b13f47030c5d43b3c5a5927b3917bd0))

# [11.0.0-alpha.33](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.32...v11.0.0-alpha.33) (2026-01-22)

### Features

- add `compassHiddenFacingNorth` to `MapView` ([#1232](https://github.com/maplibre/maplibre-react-native/issues/1232)) ([ad7c24c](https://github.com/maplibre/maplibre-react-native/commit/ad7c24cc0c7f49469a52bb7355acc50a39299bf7))

# [11.0.0-alpha.32](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.31...v11.0.0-alpha.32) (2026-01-22)

### Features

- **OfflineManager:** migrate to new Architecture ([#1184](https://github.com/maplibre/maplibre-react-native/issues/1184)) ([e9da813](https://github.com/maplibre/maplibre-react-native/commit/e9da813316ce096ed710c005813e7262344d2805))

# [11.0.0-alpha.31](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.30...v11.0.0-alpha.31) (2026-01-19)

### Features

- migrate Sources to new Architecture ([#1223](https://github.com/maplibre/maplibre-react-native/issues/1223)) ([b7f4753](https://github.com/maplibre/maplibre-react-native/commit/b7f4753526d1da24e3c3b0ca75a7982feb2693c3))

# [11.0.0-alpha.30](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.29...v11.0.0-alpha.30) (2026-01-17)

### Bug Fixes

- **MapView:** use codegen for AndroidTextureMapView ([#1210](https://github.com/maplibre/maplibre-react-native/issues/1210)) ([848d3b3](https://github.com/maplibre/maplibre-react-native/commit/848d3b3caf65e58e0342ecc7899fba3c82e4be01))

# [11.0.0-alpha.29](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.28...v11.0.0-alpha.29) (2026-01-16)

### Bug Fixes

- **MapView:** onPress bubbles from Sources ([#1211](https://github.com/maplibre/maplibre-react-native/issues/1211)) ([d7dee4b](https://github.com/maplibre/maplibre-react-native/commit/d7dee4bfe1d372ad49d4872cf5c901ccfce6541e))

# [11.0.0-alpha.28](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.27...v11.0.0-alpha.28) (2026-01-08)

### Bug Fixes

- **Images:** unwrap event payload ([#1207](https://github.com/maplibre/maplibre-react-native/issues/1207)) ([e810b07](https://github.com/maplibre/maplibre-react-native/commit/e810b07878d9e90da8ac8d2db3b9a98e0793c0a2))

# [11.0.0-alpha.27](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.26...v11.0.0-alpha.27) (2026-01-07)

### Features

- **ShapeSource:** migrate to new Architecture ([#1182](https://github.com/maplibre/maplibre-react-native/issues/1182)) ([2e0e4e7](https://github.com/maplibre/maplibre-react-native/commit/2e0e4e78f84a1bcc18600d6b4993cbe6c8f7f97d))

# [11.0.0-alpha.26](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.25...v11.0.0-alpha.26) (2026-01-06)

### Features

- **Android:** upgrade MapLibre Native to 12.2.3 ([#1204](https://github.com/maplibre/maplibre-react-native/issues/1204)) ([9ae2327](https://github.com/maplibre/maplibre-react-native/commit/9ae2327ecc7f23136ceb710d851f045d8ae62b76))
- **iOS:** upgrade MapLibre Native to 6.22.1 ([#1203](https://github.com/maplibre/maplibre-react-native/issues/1203)) ([b0399f4](https://github.com/maplibre/maplibre-react-native/commit/b0399f4d226ef8c38b3ea85f8fbd4d235f426594))

# [11.0.0-alpha.25](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.24...v11.0.0-alpha.25) (2025-12-26)

### Bug Fixes

- **Android:** MapView region change events center ([#1183](https://github.com/maplibre/maplibre-react-native/issues/1183)) ([c5ab2a0](https://github.com/maplibre/maplibre-react-native/commit/c5ab2a0f33c817ecf4711db256f0fbd9351bdd28))

# [11.0.0-alpha.24](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.23...v11.0.0-alpha.24) (2025-12-24)

### Bug Fixes

- **OfflineManager:** remove payload wrapper from events ([#1181](https://github.com/maplibre/maplibre-react-native/issues/1181)) ([4258aef](https://github.com/maplibre/maplibre-react-native/commit/4258aefe6d3c5380f684a1c0778d0825f4ce3494))

# [11.0.0-alpha.23](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.22...v11.0.0-alpha.23) (2025-12-18)

### Bug Fixes

- **android:** MapView onPress structure ([#1178](https://github.com/maplibre/maplibre-react-native/issues/1178)) ([1292ef9](https://github.com/maplibre/maplibre-react-native/commit/1292ef9a37821ce5a43c2dba8cc31f8ae9cfe81a))

# [11.0.0-alpha.22](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.21...v11.0.0-alpha.22) (2025-12-14)

### Features

- align MapView and Camera APIs with GL JS ([#1156](https://github.com/maplibre/maplibre-react-native/issues/1156)) ([67a2a05](https://github.com/maplibre/maplibre-react-native/commit/67a2a05039092a350ef5fd6506611cab9ea7145d))

# [11.0.0-alpha.21](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.20...v11.0.0-alpha.21) (2025-12-03)

### Bug Fixes

- add ACCESS_COARSE_LOCATION to AndroidManifest ([#1143](https://github.com/maplibre/maplibre-react-native/issues/1143)) ([69536bf](https://github.com/maplibre/maplibre-react-native/commit/69536bfaa5db11338b303499c994cdb9a89a1164))

# [11.0.0-alpha.20](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.19...v11.0.0-alpha.20) (2025-12-02)

### Bug Fixes

- MapView project and unproject results ([#1141](https://github.com/maplibre/maplibre-react-native/issues/1141)) ([a00570a](https://github.com/maplibre/maplibre-react-native/commit/a00570ad1dbf03634c993148c7fa8744a8384c4e))

# [11.0.0-alpha.19](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.18...v11.0.0-alpha.19) (2025-12-01)

### Features

- add unified requestPermissions to LocationManager ([#1138](https://github.com/maplibre/maplibre-react-native/issues/1138)) ([9700dec](https://github.com/maplibre/maplibre-react-native/commit/9700dec9db6156b7bc1b6b6cbe2da3acc2922a5e))

# [11.0.0-alpha.18](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.17...v11.0.0-alpha.18) (2025-11-30)

### Features

- migrate LogManager to new Architecture ([#1136](https://github.com/maplibre/maplibre-react-native/issues/1136)) ([3782e77](https://github.com/maplibre/maplibre-react-native/commit/3782e77d707993b5f83a1a0b1e73032b7e3eefef))

# [11.0.0-alpha.17](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.16...v11.0.0-alpha.17) (2025-11-26)

### Features

- migrate UserLocation to new Architecture ([#1114](https://github.com/maplibre/maplibre-react-native/issues/1114)) ([3bf31d3](https://github.com/maplibre/maplibre-react-native/commit/3bf31d3f910822a12934a0f9310820fd05014179))

# [11.0.0-alpha.16](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.15...v11.0.0-alpha.16) (2025-11-25)

### Bug Fixes

- **ios:** MapView methods references ([#1129](https://github.com/maplibre/maplibre-react-native/issues/1129)) ([39a7d94](https://github.com/maplibre/maplibre-react-native/commit/39a7d94c6ddc35f21bf82eaf8ae3881f11d7955b))

# [11.0.0-alpha.15](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.14...v11.0.0-alpha.15) (2025-11-24)

### Bug Fixes

- **ios:** always update MapLibre Native version requirement ([#1116](https://github.com/maplibre/maplibre-react-native/issues/1116)) ([2ce4fc6](https://github.com/maplibre/maplibre-react-native/commit/2ce4fc6600deace67187c1b3b435fea27ad26fb3))

# [11.0.0-alpha.14](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.13...v11.0.0-alpha.14) (2025-11-18)

### Features

- migrate LocationManager to new Architecture ([#1111](https://github.com/maplibre/maplibre-react-native/issues/1111)) ([0df068c](https://github.com/maplibre/maplibre-react-native/commit/0df068cdb5a8c29d3e0c419c7c79693e5a748ddc))

# [11.0.0-alpha.13](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.12...v11.0.0-alpha.13) (2025-11-18)

### Bug Fixes

- Camera onTrackUserLocationChange null value ([#1113](https://github.com/maplibre/maplibre-react-native/issues/1113)) ([728368c](https://github.com/maplibre/maplibre-react-native/commit/728368c8f583daf7a4f92f19a0444eb944da47db))

# [11.0.0-alpha.12](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.11...v11.0.0-alpha.12) (2025-11-17)

### Bug Fixes

- **android:** resolve takeSnap with uri directly ([#1092](https://github.com/maplibre/maplibre-react-native/issues/1092)) ([d26e47b](https://github.com/maplibre/maplibre-react-native/commit/d26e47b71363399a37bc1e8071212b64805a2363))
- make MapView fill parent ([#1110](https://github.com/maplibre/maplibre-react-native/issues/1110)) ([c21197e](https://github.com/maplibre/maplibre-react-native/commit/c21197e3e825c3ec2ae5851c9882d035606c8d41))

# [11.0.0-alpha.11](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.10...v11.0.0-alpha.11) (2025-11-11)

### Features

- replace Light component with light prop on MapView ([#1097](https://github.com/maplibre/maplibre-react-native/issues/1097)) ([0dc781d](https://github.com/maplibre/maplibre-react-native/commit/0dc781de80537614d79d5dd4a6ddefd1f0cc3a34))

### BREAKING CHANGES

- replace Light component with light prop on MapView

# [11.0.0-alpha.10](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.9...v11.0.0-alpha.10) (2025-11-05)

### Bug Fixes

- MapView contentInset optionals on Android ([#1090](https://github.com/maplibre/maplibre-react-native/issues/1090)) ([0a3481a](https://github.com/maplibre/maplibre-react-native/commit/0a3481ac70bcad07a7af9e6107acb3d36ef06809))

# [11.0.0-alpha.9](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.8...v11.0.0-alpha.9) (2025-11-02)

### Features

- migrate MapView & Camera to new architecture ([#861](https://github.com/maplibre/maplibre-react-native/issues/861)) ([5135a7e](https://github.com/maplibre/maplibre-react-native/commit/5135a7e64e1c950f8f2878b989aa0adb7cde9a77))

### BREAKING CHANGES

- new API for `MapView` and `Camera`, please refer to the [v11 migration guide](https://github.com/maplibre/maplibre-react-native/blob/alpha/docs/content/setup/migrations/v11.md)

# [11.0.0-alpha.8](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.7...v11.0.0-alpha.8) (2025-10-28)

### Bug Fixes

- export MLRNCustomHeaders from Pods ([#1052](https://github.com/maplibre/maplibre-react-native/issues/1052)) ([6505766](https://github.com/maplibre/maplibre-react-native/commit/6505766d78ee7e1a5f02c2eef5f7f417a3579f31))

# [11.0.0-alpha.7](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.6...v11.0.0-alpha.7) (2025-10-22)

### Features

- upgrade @maplibre/maplibre-gl-style-spec to 24.3.0 ([#1051](https://github.com/maplibre/maplibre-react-native/issues/1051)) ([1304491](https://github.com/maplibre/maplibre-react-native/commit/13044914afce779795ca89e0e329dfad178d6985))

# [11.0.0-alpha.6](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.5...v11.0.0-alpha.6) (2025-10-21)

### Bug Fixes

- export CameraStop ([#969](https://github.com/maplibre/maplibre-react-native/issues/969)) ([b08ca82](https://github.com/maplibre/maplibre-react-native/commit/b08ca82fea15466e5453c99c61aac1ce90d719d7))

### Features

- add SDF image support ([#1027](https://github.com/maplibre/maplibre-react-native/issues/1027)) ([1f4a0f3](https://github.com/maplibre/maplibre-react-native/commit/1f4a0f38ea9c3a485b60aeb5d6b0ffe9fe2aafa5))

# [11.0.0-alpha.5](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.4...v11.0.0-alpha.5) (2025-07-13)

### Features

- add clusterMinPoints props to ShapeSource ([#924](https://github.com/maplibre/maplibre-react-native/issues/924)) ([8b54f53](https://github.com/maplibre/maplibre-react-native/commit/8b54f5349b01c8204c870b5e7b2f6d92635e3dac))
- upgrade MapLibre Native Android 11.12.1 ([#927](https://github.com/maplibre/maplibre-react-native/issues/927)) ([d6e2d40](https://github.com/maplibre/maplibre-react-native/commit/d6e2d402a0bd0ac1fd516e24f00ad1dcab2eaf32))
- upgrade MapLibre Native iOS 6.17.1 ([#926](https://github.com/maplibre/maplibre-react-native/issues/926)) ([c5e2605](https://github.com/maplibre/maplibre-react-native/commit/c5e26059889a8ab3987a5f2b0164504dc90133e2))

# [11.0.0-alpha.4](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.3...v11.0.0-alpha.4) (2025-06-07)

### Bug Fixes

- ShapeSource features method on iOS ([#856](https://github.com/maplibre/maplibre-react-native/issues/856)) ([b3f6a07](https://github.com/maplibre/maplibre-react-native/commit/b3f6a07ba004c2a7106001ef271ab2d34a39e0cf))

# [11.0.0-alpha.3](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.2...v11.0.0-alpha.3) (2025-06-06)

### Features

- upgrade Android native dependencies ([#858](https://github.com/maplibre/maplibre-react-native/issues/858)) ([50fbf7c](https://github.com/maplibre/maplibre-react-native/commit/50fbf7cc1fd7caee04c45d7a45eff5f2f606ac2e))
- upgrade MapLibre Native Android 11.10.1 ([#857](https://github.com/maplibre/maplibre-react-native/issues/857)) ([c235ae8](https://github.com/maplibre/maplibre-react-native/commit/c235ae8598740a515db0dc7edaf32f73530c7a52))
- upgrade MapLibre Native iOS 6.14.0 ([#855](https://github.com/maplibre/maplibre-react-native/issues/855)) ([4f9bbdc](https://github.com/maplibre/maplibre-react-native/commit/4f9bbdce0410090c68d15042e225b2cb6e126749))

# [11.0.0-alpha.2](https://github.com/maplibre/maplibre-react-native/compare/v11.0.0-alpha.1...v11.0.0-alpha.2) (2025-06-04)

### Features

- remove deprecated exports, props and token functions ([#854](https://github.com/maplibre/maplibre-react-native/issues/854)) ([9f8fe1a](https://github.com/maplibre/maplibre-react-native/commit/9f8fe1a7c8920f5135e7c4550d6b7201c22f5edf))

### BREAKING CHANGES

- remove default index export, lower case module exports, `units` prop from `AnimatedRouteCoordinatesArray` and `setAccessToken`/`getAccessToken` methods from `MLRNModule`

# [11.0.0-alpha.1](https://github.com/maplibre/maplibre-react-native/compare/v10.1.5...v11.0.0-alpha.1) (2025-06-04)

### Features

- migrate SnapshotModule to new architecture ([#828](https://github.com/maplibre/maplibre-react-native/issues/828)) ([dd56975](https://github.com/maplibre/maplibre-react-native/commit/dd569750a1984a44550ebf0c78ac7b6403928128))

### BREAKING CHANGES

- remove support for old architecture

## [10.4.2](https://github.com/maplibre/maplibre-react-native/compare/v10.4.1...v10.4.2) (2025-12-03)

### Bug Fixes

- add ACCESS_COARSE_LOCATION to AndroidManifest ([#1143](https://github.com/maplibre/maplibre-react-native/issues/1143)) ([69536bf](https://github.com/maplibre/maplibre-react-native/commit/69536bfaa5db11338b303499c994cdb9a89a1164))

## [10.4.1](https://github.com/maplibre/maplibre-react-native/compare/v10.4.0...v10.4.1) (2025-11-24)

### Bug Fixes

- **ios:** always update MapLibre Native version requirement ([#1116](https://github.com/maplibre/maplibre-react-native/issues/1116)) ([2ce4fc6](https://github.com/maplibre/maplibre-react-native/commit/2ce4fc6600deace67187c1b3b435fea27ad26fb3))

# [10.4.0](https://github.com/maplibre/maplibre-react-native/compare/v10.3.0...v10.4.0) (2025-10-22)

### Features

- upgrade @maplibre/maplibre-gl-style-spec to 24.3.0 ([#1051](https://github.com/maplibre/maplibre-react-native/issues/1051)) ([1304491](https://github.com/maplibre/maplibre-react-native/commit/13044914afce779795ca89e0e329dfad178d6985))

# [10.3.0](https://github.com/maplibre/maplibre-react-native/compare/v10.2.1...v10.3.0) (2025-10-21)

### Features

- add SDF image support ([#1027](https://github.com/maplibre/maplibre-react-native/issues/1027)) ([1f4a0f3](https://github.com/maplibre/maplibre-react-native/commit/1f4a0f38ea9c3a485b60aeb5d6b0ffe9fe2aafa5))

## [10.2.1](https://github.com/maplibre/maplibre-react-native/compare/v10.2.0...v10.2.1) (2025-08-15)

### Bug Fixes

- export CameraStop ([#969](https://github.com/maplibre/maplibre-react-native/issues/969)) ([b08ca82](https://github.com/maplibre/maplibre-react-native/commit/b08ca82fea15466e5453c99c61aac1ce90d719d7))

# [10.2.0](https://github.com/maplibre/maplibre-react-native/compare/v10.1.6...v10.2.0) (2025-07-12)

### Features

- add clusterMinPoints props to ShapeSource ([#924](https://github.com/maplibre/maplibre-react-native/issues/924)) ([8b54f53](https://github.com/maplibre/maplibre-react-native/commit/8b54f5349b01c8204c870b5e7b2f6d92635e3dac))
- upgrade MapLibre Native Android 11.12.1 ([#927](https://github.com/maplibre/maplibre-react-native/issues/927)) ([d6e2d40](https://github.com/maplibre/maplibre-react-native/commit/d6e2d402a0bd0ac1fd516e24f00ad1dcab2eaf32))
- upgrade MapLibre Native iOS 6.17.1 ([#926](https://github.com/maplibre/maplibre-react-native/issues/926)) ([c5e2605](https://github.com/maplibre/maplibre-react-native/commit/c5e26059889a8ab3987a5f2b0164504dc90133e2))

## [10.1.6](https://github.com/maplibre/maplibre-react-native/compare/v10.1.5...v10.1.6) (2025-06-06)

### Bug Fixes

- ShapeSource features method on iOS ([#856](https://github.com/maplibre/maplibre-react-native/issues/856)) ([b3f6a07](https://github.com/maplibre/maplibre-react-native/commit/b3f6a07ba004c2a7106001ef271ab2d34a39e0cf))

## [10.1.5](https://github.com/maplibre/maplibre-react-native/compare/v10.1.4...v10.1.5) (2025-06-01)

### Bug Fixes

- export Expression and OnPressEvent types ([#833](https://github.com/maplibre/maplibre-react-native/issues/833)) ([4c1cfb5](https://github.com/maplibre/maplibre-react-native/commit/4c1cfb585007a3ecda7a457d0754109a06ad4e4d))
- remove expo plugin withExcludedSimulatorArchitectures ([#839](https://github.com/maplibre/maplibre-react-native/issues/839)) ([35d5ad0](https://github.com/maplibre/maplibre-react-native/commit/35d5ad0f0dab3bd5be116b04e9a7452bc88fb614))

## [10.1.4](https://github.com/maplibre/maplibre-react-native/compare/v10.1.3...v10.1.4) (2025-03-12)

### Bug Fixes

- switching followUserLocation on iOS ([#718](https://github.com/maplibre/maplibre-react-native/issues/718)) ([697aa1b](https://github.com/maplibre/maplibre-react-native/commit/697aa1b2c2778c35525330111c9d8a2bf5315a05))

## [10.1.3](https://github.com/maplibre/maplibre-react-native/compare/v10.1.2...v10.1.3) (2025-03-10)

### Bug Fixes

- fitBounds on iOS across 180th meridian ([#709](https://github.com/maplibre/maplibre-react-native/issues/709)) ([46645e1](https://github.com/maplibre/maplibre-react-native/commit/46645e17000461cb4960fb6611b72099172a4aa3))

## [10.1.2](https://github.com/maplibre/maplibre-react-native/compare/v10.1.1...v10.1.2) (2025-03-10)

### Bug Fixes

- AnimatedRouteCoordinatesArray regression ([#697](https://github.com/maplibre/maplibre-react-native/issues/697)) ([717c189](https://github.com/maplibre/maplibre-react-native/commit/717c1894f44141b868fabe1aaf4607fa25e9946d))
- ShapeSource ref for reanimated ([#708](https://github.com/maplibre/maplibre-react-native/issues/708)) ([c392dcd](https://github.com/maplibre/maplibre-react-native/commit/c392dcdf632110b1dcff051826179563a5ec27a2))

## [10.1.1](https://github.com/maplibre/maplibre-react-native/compare/v10.1.0...v10.1.1) (2025-03-10)

### Bug Fixes

- render UserLocation when heading is 0 ([#694](https://github.com/maplibre/maplibre-react-native/issues/694)) ([5c39c3a](https://github.com/maplibre/maplibre-react-native/commit/5c39c3a7b9db0ffccc9b72323e0f82824e59fb68))

# [10.1.0](https://github.com/maplibre/maplibre-react-native/compare/v10.0.1...v10.1.0) (2025-02-25)

### Bug Fixes

- usage of PMTiles on iOS 17 through VectorSource with NSString ([#625](https://github.com/maplibre/maplibre-react-native/issues/625)) ([f9d0823](https://github.com/maplibre/maplibre-react-native/commit/f9d0823b3e4063dc89a35502d321d5d84bb37dc1))

### Features

- allow configuration of Android SDK variant ([#622](https://github.com/maplibre/maplibre-react-native/issues/622)) ([6bc5fec](https://github.com/maplibre/maplibre-react-native/commit/6bc5fec6b7c0bf63cd48bd5aa8d3f877dc2e70d2))
- upgrade MapLibre Native Android (11.8.1) & iOS (6.11.0) ([#650](https://github.com/maplibre/maplibre-react-native/issues/650)) ([0053ee7](https://github.com/maplibre/maplibre-react-native/commit/0053ee779d77240d599a819dd1bc640092eb52c6))

## [10.0.1](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0...v10.0.1) (2025-01-21)

### Bug Fixes

- plugin remove obsolete `gradle.properties` ([#621](https://github.com/maplibre/maplibre-react-native/issues/621)) ([31bf300](https://github.com/maplibre/maplibre-react-native/commit/31bf300fe2997ba7bd33c9f66c1eca0328c94f51))

# [10.0.0](https://github.com/maplibre/maplibre-react-native/compare/v9.1.0...v10.0.0) (2025-01-14)

For upgrading review the [v10 migration guide](https://maplibre.org/maplibre-react-native/docs/setup/migrations/v10).

### Bug Fixes

- `VectorSource` `onPress` returning null geometry on Android ([250ee6f](https://github.com/maplibre/maplibre-react-native/commit/250ee6f79519b611831a39944fe2270124812bc8)), closes [#538](https://github.com/maplibre/maplibre-react-native/issues/538)
- `VectorSource` `onPress` returning null geometry on Android ([a130786](https://github.com/maplibre/maplibre-react-native/commit/a130786d8b036d1f9700774fba031f408364194e)), closes [#538](https://github.com/maplibre/maplibre-react-native/issues/538)
- add @babel/plugin-transform-private-methods for jest ([3a2188f](https://github.com/maplibre/maplibre-react-native/commit/3a2188fba3d0b3c6a20421e6f02a9f7a6a0e924b))
- add generic expo config plugin to remove duplicate signature ([#453](https://github.com/maplibre/maplibre-react-native/issues/453)) ([2671381](https://github.com/maplibre/maplibre-react-native/commit/267138120a15cabd2d3aaf89333d83033e9f8d32))
- added GeometryCollection to GeoJSONUtils ([#556](https://github.com/maplibre/maplibre-react-native/issues/556)) ([e6b7a66](https://github.com/maplibre/maplibre-react-native/commit/e6b7a6643e31aeba63976131edf3ef1992eabd2a))
- allow MapView and Images to have no children ([#521](https://github.com/maplibre/maplibre-react-native/issues/521)) ([1e35bf6](https://github.com/maplibre/maplibre-react-native/commit/1e35bf6a37b8c0b5023c62c2e4fc84c64480cf74))
- allow resetting contentInset with 0 ([#468](https://github.com/maplibre/maplibre-react-native/issues/468)) ([1fe42c6](https://github.com/maplibre/maplibre-react-native/commit/1fe42c6b3880d595d6ec467f07322ad58a0fbf19))
- android example crashing on launch ([#372](https://github.com/maplibre/maplibre-react-native/issues/372)) ([aeef5c3](https://github.com/maplibre/maplibre-react-native/commit/aeef5c3991e6ef78d8a6a227dd15d83c590474e3))
- cleanup yarn setup ([#463](https://github.com/maplibre/maplibre-react-native/issues/463)) ([d9a4d30](https://github.com/maplibre/maplibre-react-native/commit/d9a4d30b16b625860c4567c233f4f5ed870200be))
- corepack enable on publish workflow ([2d13f33](https://github.com/maplibre/maplibre-react-native/commit/2d13f33788014cec54e9155e1f6d815804b2e3bc))
- correct types in MapView ([#268](https://github.com/maplibre/maplibre-react-native/issues/268)) ([0ea35c4](https://github.com/maplibre/maplibre-react-native/commit/0ea35c4c3d0dd1a395423f322342128b250d8192))
- disable code signing for release builds ([b3cf088](https://github.com/maplibre/maplibre-react-native/commit/b3cf0883443e23ea24746505bf880902930d6475))
- disable library code signing ([22030dd](https://github.com/maplibre/maplibre-react-native/commit/22030dd04519087af0a71b61e985dce71179e6d1))
- empty pbxproj and dwarf-with-dsym plugin config for EAS ([#458](https://github.com/maplibre/maplibre-react-native/issues/458)) ([0d54b46](https://github.com/maplibre/maplibre-react-native/commit/0d54b46da0af354ebaaddba3abe762bb9782a2d9))
- expo-app should load library from workspace:. ([016b44a](https://github.com/maplibre/maplibre-react-native/commit/016b44aa45a3421544f1ebb658ec97628bb90521))
- export custom header methods ([#552](https://github.com/maplibre/maplibre-react-native/issues/552)) ([58abdb0](https://github.com/maplibre/maplibre-react-native/commit/58abdb0a854e1e17e5dbb15e950e790579ee1716)), closes [#551](https://github.com/maplibre/maplibre-react-native/issues/551)
- group dependabot commits by core, dev and example ([#165](https://github.com/maplibre/maplibre-react-native/issues/165)) ([b697978](https://github.com/maplibre/maplibre-react-native/commit/b697978553ee429c04e64ac685465c8355500e04))
- keep ts-ignore for headingIcon in library [#476](https://github.com/maplibre/maplibre-react-native/issues/476) ([#477](https://github.com/maplibre/maplibre-react-native/issues/477)) ([ef62454](https://github.com/maplibre/maplibre-react-native/commit/ef6245431c78bb20be3a3b09dd81d89ceda60d1b))
- make `follow` props on `Camera` deterministic ([#550](https://github.com/maplibre/maplibre-react-native/issues/550)) ([e9256e7](https://github.com/maplibre/maplibre-react-native/commit/e9256e737c3ae4051d5d67f6baa89a02119520d2))
- make MarkerView props with defaults optional ([#460](https://github.com/maplibre/maplibre-react-native/issues/460)) ([185cf3e](https://github.com/maplibre/maplibre-react-native/commit/185cf3e75fb947634530ef7ee5c2085fd8a2e414))
- plugin for debug simulator ([#164](https://github.com/maplibre/maplibre-react-native/issues/164)) ([06b23d4](https://github.com/maplibre/maplibre-react-native/commit/06b23d48732e093f1eb5056439f3a08d0f2f84fc))
- remove AbortController test mock ([#403](https://github.com/maplibre/maplibre-react-native/issues/403)) ([698b558](https://github.com/maplibre/maplibre-react-native/commit/698b558007d8b4bea3a6198a6417f26eb157053d))
- round compass margins and attribution position to nearest integers [android] ([#294](https://github.com/maplibre/maplibre-react-native/issues/294)) ([c89c842](https://github.com/maplibre/maplibre-react-native/commit/c89c842778cfb91ee3f3424de35515060903f910))
- setMaxAnimationFps on null ([#440](https://github.com/maplibre/maplibre-react-native/issues/440)) ([2884256](https://github.com/maplibre/maplibre-react-native/commit/288425645ce979a0526a69e1f386a5d6dc68a764))
- style expressions ([#466](https://github.com/maplibre/maplibre-react-native/issues/466)) ([2202908](https://github.com/maplibre/maplibre-react-native/commit/2202908e01474f64e704604c89ecd475d3844b30))
- trigger release after npm maintenance ([#548](https://github.com/maplibre/maplibre-react-native/issues/548)) ([f0fca00](https://github.com/maplibre/maplibre-react-native/commit/f0fca00fd255a2a1bc157b92d1cd88a8b87d5933))
- types of `getPointInView` and `getCoordinateFromView` ([#601](https://github.com/maplibre/maplibre-react-native/issues/601)) ([c7537b5](https://github.com/maplibre/maplibre-react-native/commit/c7537b505f99830fa16648e3002eb838e4a60f49))
- updated Mapbox callstack check for iOS custom headers to check for MapLibre instead ([#461](https://github.com/maplibre/maplibre-react-native/issues/461)) ([a6d6216](https://github.com/maplibre/maplibre-react-native/commit/a6d6216f3dd3b368dfed01a42a3e657f64c1f832))
- use UIManager exported from react-native ([#511](https://github.com/maplibre/maplibre-react-native/issues/511)) ([a4030b5](https://github.com/maplibre/maplibre-react-native/commit/a4030b5906d47d12df74d02088fb12ee1f2380c1))
- yarn implementation ([#419](https://github.com/maplibre/maplibre-react-native/issues/419)) ([39233b1](https://github.com/maplibre/maplibre-react-native/commit/39233b13a2b671f01cb0e903806544655cadee08))

### Continuous Integration

- add semantic release ([#526](https://github.com/maplibre/maplibre-react-native/issues/526)) ([069b6c5](https://github.com/maplibre/maplibre-react-native/commit/069b6c564aa92b0c4019a714142c104190b838ed))

### Features

- add Expo plugin props ([#589](https://github.com/maplibre/maplibre-react-native/issues/589)) ([51fbb00](https://github.com/maplibre/maplibre-react-native/commit/51fbb003dfd70bb119814b44fa588c9dfa387993))
- align react and react-native versions for development ([b92abfe](https://github.com/maplibre/maplibre-react-native/commit/b92abfe3e505368f5c39632ee32a0ed352d6706d))
- allow using google location engine on Android ([#586](https://github.com/maplibre/maplibre-react-native/issues/586)) ([92ffdb7](https://github.com/maplibre/maplibre-react-native/commit/92ffdb71d5e734e7e8067482d3aaf459ef67f72f))
- configure packages/examples ([c4510c3](https://github.com/maplibre/maplibre-react-native/commit/c4510c3be600fddc21f5044834c7f2f7b652c246))
- drop `MapLibreGL` naming and deprecate `export default` ([#567](https://github.com/maplibre/maplibre-react-native/issues/567)) ([aa0c73d](https://github.com/maplibre/maplibre-react-native/commit/aa0c73d6af51ec782ac2051ed4f6a51b812e4a8f))
- export RegionPayload and MapLibreRNEvent types ([#544](https://github.com/maplibre/maplibre-react-native/issues/544)) ([b342f1b](https://github.com/maplibre/maplibre-react-native/commit/b342f1b5c82fe3d8bb1a353ebb33c3df26d47532))
- extract android UserLocation FPS ([#428](https://github.com/maplibre/maplibre-react-native/issues/428)) ([8c0abaa](https://github.com/maplibre/maplibre-react-native/commit/8c0abaa7c61ee38720897047236d98344c23ebce))
- make `setAccessToken(null)` obsolete ([#593](https://github.com/maplibre/maplibre-react-native/issues/593)) ([df44b48](https://github.com/maplibre/maplibre-react-native/commit/df44b48dea0fadfd549b801dccd61110e9193046))
- make Camera pure ([#471](https://github.com/maplibre/maplibre-react-native/issues/471)) ([23ecf88](https://github.com/maplibre/maplibre-react-native/commit/23ecf8884aeac5c2137a90b280ad5f83abd18e31))
- MapLibre Android SDK 11.5.0 ([#455](https://github.com/maplibre/maplibre-react-native/issues/455)) ([042b759](https://github.com/maplibre/maplibre-react-native/commit/042b75983e8377d2bef844d03ccd0080bbf7e539))
- monorepo configuration ([343e7ac](https://github.com/maplibre/maplibre-react-native/commit/343e7accc963053b68c053298f6c68ababf9db07))
- mv example packages/react-native-app ([5c9d3d0](https://github.com/maplibre/maplibre-react-native/commit/5c9d3d01b8eeb93adfae3ea9e565bb9e20b09421))
- mv examples, styles, assets, utils and scenes to packages/examples ([13600fe](https://github.com/maplibre/maplibre-react-native/commit/13600feb2aca29375357b07378cb70cf56fa71b3))
- packages/expo-app ([c01abd5](https://github.com/maplibre/maplibre-react-native/commit/c01abd589f245999ce13fe2095d168e81f830981))
- remove deprecations ([#543](https://github.com/maplibre/maplibre-react-native/issues/543)) ([0c41ada](https://github.com/maplibre/maplibre-react-native/commit/0c41adac7f75b695c3edaabe50f5cef808af268b))
- remove duplicate of `OfflinePackStatus` type ([#542](https://github.com/maplibre/maplibre-react-native/issues/542)) ([9e231b7](https://github.com/maplibre/maplibre-react-native/commit/9e231b79ed5f8d7c03189cd7e2264fb0a2dcf1c9))
- remove Style component ([#547](https://github.com/maplibre/maplibre-react-native/issues/547)) ([9d4c458](https://github.com/maplibre/maplibre-react-native/commit/9d4c458b26a1ace046e8da0e3b974233cec946b2))
- remove style property enums ([#558](https://github.com/maplibre/maplibre-react-native/issues/558)) ([b89a0dd](https://github.com/maplibre/maplibre-react-native/commit/b89a0ddb29a3192c15a4ad0792710150128718ac))
- setup build step ([#504](https://github.com/maplibre/maplibre-react-native/issues/504)) ([a017d64](https://github.com/maplibre/maplibre-react-native/commit/a017d641444aec1ebb2474ed96f82dee9f589774))
- shared dependencies through packages/examples ([01a9586](https://github.com/maplibre/maplibre-react-native/commit/01a95864d32c7156248ed184975abc48b0f5b2f9))
- support new arch through interop layer ([#483](https://github.com/maplibre/maplibre-react-native/issues/483)) ([951e9cf](https://github.com/maplibre/maplibre-react-native/commit/951e9cfe3baea29053b39c14a8598065140d666c))
- unify `MapView`s `styleURL` and `styleJSON` to `mapStyle` ([#559](https://github.com/maplibre/maplibre-react-native/issues/559)) ([7d22f16](https://github.com/maplibre/maplibre-react-native/commit/7d22f169de2ee8d713fb45e0cb0f8fc8918681f1))
- update maplibre native version ([#61](https://github.com/maplibre/maplibre-react-native/issues/61)) ([25c418a](https://github.com/maplibre/maplibre-react-native/commit/25c418a612c731e43f432d7e7b0650e88b57a411))
- upgrade turf to v7 and remove geo utils ([#478](https://github.com/maplibre/maplibre-react-native/issues/478)) ([a45fc55](https://github.com/maplibre/maplibre-react-native/commit/a45fc558cd49cc28ced40a572851be7136419359))
- upgrade Android gradle setup ([#539](https://github.com/maplibre/maplibre-react-native/issues/539)) ([761ae0d](https://github.com/maplibre/maplibre-react-native/commit/761ae0d527169eef663bb61222847e7110fc2221))
- upgrade dependencies ([#535](https://github.com/maplibre/maplibre-react-native/issues/535)) ([047f87f](https://github.com/maplibre/maplibre-react-native/commit/047f87f7ba2fc02f73a1b2e5a7793b8ed000ed77))
- upgrade MapLibre Native ([#563](https://github.com/maplibre/maplibre-react-native/issues/563)) ([d2b7f5d](https://github.com/maplibre/maplibre-react-native/commit/d2b7f5d39728466e8e1d72c1ea4eb7387929d878))
- upgrade MapLibre Native Android to v11.8.0 ([#597](https://github.com/maplibre/maplibre-react-native/issues/597)) ([410d0c3](https://github.com/maplibre/maplibre-react-native/commit/410d0c395e195bfaf3d17a1c9f3eedeeffaf503f))
- upgrade MapLibre Native iOS to v6.10.0 ([#598](https://github.com/maplibre/maplibre-react-native/issues/598)) ([b596c76](https://github.com/maplibre/maplibre-react-native/commit/b596c76c58f1c11bc4eda571c87f2743e462ad8c))
- use `withPodfile` instead of `withDangerousMod` in Expo Plugin ([#587](https://github.com/maplibre/maplibre-react-native/issues/587)) ([56d02e1](https://github.com/maplibre/maplibre-react-native/commit/56d02e12cbba401fec8896ab1f96db48bb3bc1d2))

### BREAKING CHANGES

- remove `styleURL` and `styleJSON` from `MapView`, use `mapStyle` instead
- remove style property enums
- remove `Style` component, use `styleJSON` of `MapView` instead
- deprecate `UserTrackingModes` is removed in favor of `UserTrackingMode`
- remove deprecated `setCamera` from `MapView`
- remove deprecated `byId` methods from `ShapeSource`
- remove deprecated `children` from `SymbolSource`
- remove deprecated `assets` key from `Images`
- remove deprecated event keys
- replace `OfflineProgressStatus` with `OfflinePackStatus`
- upgrade native packages and migrate components
- changes to `Camera` component
  - Remove `allowUpdates` prop
  - Remove `triggerKey` prop
  - Set default `animationMode` for controlled `Camera` to `CameraMode.None`

# [10.0.0-beta.21](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.20...v10.0.0-beta.21) (2025-01-13)

### Bug Fixes

- `VectorSource` `onPress` returning null geometry on Android ([a130786](https://github.com/maplibre/maplibre-react-native/commit/a130786d8b036d1f9700774fba031f408364194e)), closes [#538](https://github.com/maplibre/maplibre-react-native/issues/538)

# [10.0.0-beta.20](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.19...v10.0.0-beta.20) (2025-01-12)

### Bug Fixes

- types of `getPointInView` and `getCoordinateFromView` ([#601](https://github.com/maplibre/maplibre-react-native/issues/601)) ([c7537b5](https://github.com/maplibre/maplibre-react-native/commit/c7537b505f99830fa16648e3002eb838e4a60f49))

# [10.0.0-beta.19](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.18...v10.0.0-beta.19) (2025-01-10)

### Features

- add Expo plugin props ([#589](https://github.com/maplibre/maplibre-react-native/issues/589)) ([51fbb00](https://github.com/maplibre/maplibre-react-native/commit/51fbb003dfd70bb119814b44fa588c9dfa387993))
- upgrade MapLibre Native Android to v11.8.0 ([#597](https://github.com/maplibre/maplibre-react-native/issues/597)) ([410d0c3](https://github.com/maplibre/maplibre-react-native/commit/410d0c395e195bfaf3d17a1c9f3eedeeffaf503f))
- upgrade MapLibre Native iOS to v6.10.0 ([#598](https://github.com/maplibre/maplibre-react-native/issues/598)) ([b596c76](https://github.com/maplibre/maplibre-react-native/commit/b596c76c58f1c11bc4eda571c87f2743e462ad8c))

# [10.0.0-beta.18](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.17...v10.0.0-beta.18) (2025-01-06)

### Features

- make `setAccessToken(null)` obsolete ([#593](https://github.com/maplibre/maplibre-react-native/issues/593)) ([df44b48](https://github.com/maplibre/maplibre-react-native/commit/df44b48dea0fadfd549b801dccd61110e9193046))

# [10.0.0-beta.17](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.16...v10.0.0-beta.17) (2025-01-03)

### Features

- allow using google location engine on Android ([#586](https://github.com/maplibre/maplibre-react-native/issues/586)) ([92ffdb7](https://github.com/maplibre/maplibre-react-native/commit/92ffdb71d5e734e7e8067482d3aaf459ef67f72f))

# [10.0.0-beta.16](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.15...v10.0.0-beta.16) (2025-01-03)

### Features

- use `withPodfile` instead of `withDangerousMod` in Expo Plugin ([#587](https://github.com/maplibre/maplibre-react-native/issues/587)) ([56d02e1](https://github.com/maplibre/maplibre-react-native/commit/56d02e12cbba401fec8896ab1f96db48bb3bc1d2))

# [10.0.0-beta.15](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.14...v10.0.0-beta.15) (2024-12-27)

### Bug Fixes

- added GeometryCollection to GeoJSONUtils ([#556](https://github.com/maplibre/maplibre-react-native/issues/556)) ([e6b7a66](https://github.com/maplibre/maplibre-react-native/commit/e6b7a6643e31aeba63976131edf3ef1992eabd2a))

# [10.0.0-beta.14](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.13...v10.0.0-beta.14) (2024-12-27)

### Bug Fixes

- make `follow` props on `Camera` deterministic ([#550](https://github.com/maplibre/maplibre-react-native/issues/550)) ([e9256e7](https://github.com/maplibre/maplibre-react-native/commit/e9256e737c3ae4051d5d67f6baa89a02119520d2))

# [10.0.0-beta.13](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.12...v10.0.0-beta.13) (2024-12-23)

### Features

- drop `MapLibreGL` naming and deprecate `export default` ([#567](https://github.com/maplibre/maplibre-react-native/issues/567)) ([aa0c73d](https://github.com/maplibre/maplibre-react-native/commit/aa0c73d6af51ec782ac2051ed4f6a51b812e4a8f))

# [10.0.0-beta.12](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.11...v10.0.0-beta.12) (2024-12-23)

### Features

- upgrade MapLibre Native ([#563](https://github.com/maplibre/maplibre-react-native/issues/563)) ([d2b7f5d](https://github.com/maplibre/maplibre-react-native/commit/d2b7f5d39728466e8e1d72c1ea4eb7387929d878))

# [10.0.0-beta.11](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.10...v10.0.0-beta.11) (2024-12-17)

### Features

- unify `MapView`s `styleURL` and `styleJSON` to `mapStyle` ([#559](https://github.com/maplibre/maplibre-react-native/issues/559)) ([7d22f16](https://github.com/maplibre/maplibre-react-native/commit/7d22f169de2ee8d713fb45e0cb0f8fc8918681f1))

### BREAKING CHANGES

- remove `styleURL` and `styleJSON` from `MapView`, use `mapStyle` instead

# [10.0.0-beta.10](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.9...v10.0.0-beta.10) (2024-12-17)

### Features

- remove style property enums ([#558](https://github.com/maplibre/maplibre-react-native/issues/558)) ([b89a0dd](https://github.com/maplibre/maplibre-react-native/commit/b89a0ddb29a3192c15a4ad0792710150128718ac))

### BREAKING CHANGES

- Removed style property enums

# [10.0.0-beta.9](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.8...v10.0.0-beta.9) (2024-12-15)

### Bug Fixes

- `VectorSource` `onPress` returning null geometry on Android ([250ee6f](https://github.com/maplibre/maplibre-react-native/commit/250ee6f79519b611831a39944fe2270124812bc8)), closes [#538](https://github.com/maplibre/maplibre-react-native/issues/538)

# [10.0.0-beta.8](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.7...v10.0.0-beta.8) (2024-12-10)

### Bug Fixes

- export custom header methods ([#552](https://github.com/maplibre/maplibre-react-native/issues/552)) ([58abdb0](https://github.com/maplibre/maplibre-react-native/commit/58abdb0a854e1e17e5dbb15e950e790579ee1716)), closes [#551](https://github.com/maplibre/maplibre-react-native/issues/551)

# [10.0.0-beta.7](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.6...v10.0.0-beta.7) (2024-12-09)

### Features

- remove Style component ([#547](https://github.com/maplibre/maplibre-react-native/issues/547)) ([9d4c458](https://github.com/maplibre/maplibre-react-native/commit/9d4c458b26a1ace046e8da0e3b974233cec946b2))

### BREAKING CHANGES

- Remove `Style` component, use `styleJSON` of `MapView` instead

# [10.0.0-beta.6](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.3...v10.0.0-beta.6) (2024-12-09)

### Features

- upgrade Android gradle setup ([#539](https://github.com/maplibre/maplibre-react-native/issues/539)) ([761ae0d](https://github.com/maplibre/maplibre-react-native/commit/761ae0d527169eef663bb61222847e7110fc2221))
- remove deprecations ([#543](https://github.com/maplibre/maplibre-react-native/issues/543)) ([0c41ada](https://github.com/maplibre/maplibre-react-native/commit/0c41adac7f75b695c3edaabe50f5cef808af268b))

### BREAKING CHANGES

- deprecated `UserTrackingModes` is removed in favor of `UserTrackingMode`
- removed deprecated `setCamera` from `MapView`
- removed deprecated `byId` methods from `ShapeSource`
- removed deprecated `children` from `SymbolSource`
- removed deprecated `assets` key from `Images`
- removed deprecated event keys

# [10.0.0-beta.3](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.2...v10.0.0-beta.3) (2024-12-08)

### Features

- export `RegionPayload` and `MapLibreRNEvent` types ([#544](https://github.com/maplibre/maplibre-react-native/issues/544)) ([b342f1b](https://github.com/maplibre/maplibre-react-native/commit/b342f1b5c82fe3d8bb1a353ebb33c3df26d47532))
- remove duplicate of `OfflinePackStatus` type ([#542](https://github.com/maplibre/maplibre-react-native/issues/542)) ([9e231b7](https://github.com/maplibre/maplibre-react-native/commit/9e231b79ed5f8d7c03189cd7e2264fb0a2dcf1c9))

### BREAKING CHANGES

- replace `OfflineProgressStatus` with `OfflinePackStatus`

# [10.0.0-beta.2](https://github.com/maplibre/maplibre-react-native/compare/v10.0.0-beta.1...v10.0.0-beta.2) (2024-12-08)

### Features

- upgrade dependencies ([#535](https://github.com/maplibre/maplibre-react-native/issues/535)) ([047f87f](https://github.com/maplibre/maplibre-react-native/commit/047f87f7ba2fc02f73a1b2e5a7793b8ed000ed77))

# [10.0.0-beta.1](https://github.com/maplibre/maplibre-react-native/compare/v9.1.0...v10.0.0-beta.1) (2024-12-02)

### Bug Fixes

- add @babel/plugin-transform-private-methods for jest ([3a2188f](https://github.com/maplibre/maplibre-react-native/commit/3a2188fba3d0b3c6a20421e6f02a9f7a6a0e924b))
- add generic expo config plugin to remove duplicate signature ([#453](https://github.com/maplibre/maplibre-react-native/issues/453)) ([2671381](https://github.com/maplibre/maplibre-react-native/commit/267138120a15cabd2d3aaf89333d83033e9f8d32))
- allow MapView and Images to have no children ([#521](https://github.com/maplibre/maplibre-react-native/issues/521)) ([1e35bf6](https://github.com/maplibre/maplibre-react-native/commit/1e35bf6a37b8c0b5023c62c2e4fc84c64480cf74))
- allow resetting contentInset with 0 ([#468](https://github.com/maplibre/maplibre-react-native/issues/468)) ([1fe42c6](https://github.com/maplibre/maplibre-react-native/commit/1fe42c6b3880d595d6ec467f07322ad58a0fbf19))
- android example crashing on launch ([#372](https://github.com/maplibre/maplibre-react-native/issues/372)) ([aeef5c3](https://github.com/maplibre/maplibre-react-native/commit/aeef5c3991e6ef78d8a6a227dd15d83c590474e3))
- cleanup yarn setup ([#463](https://github.com/maplibre/maplibre-react-native/issues/463)) ([d9a4d30](https://github.com/maplibre/maplibre-react-native/commit/d9a4d30b16b625860c4567c233f4f5ed870200be))
- corepack enable on publish workflow ([2d13f33](https://github.com/maplibre/maplibre-react-native/commit/2d13f33788014cec54e9155e1f6d815804b2e3bc))
- correct types in MapView ([#268](https://github.com/maplibre/maplibre-react-native/issues/268)) ([0ea35c4](https://github.com/maplibre/maplibre-react-native/commit/0ea35c4c3d0dd1a395423f322342128b250d8192))
- disable code signing for release builds ([b3cf088](https://github.com/maplibre/maplibre-react-native/commit/b3cf0883443e23ea24746505bf880902930d6475))
- disable library code signing ([22030dd](https://github.com/maplibre/maplibre-react-native/commit/22030dd04519087af0a71b61e985dce71179e6d1))
- empty pbxproj and dwarf-with-dsym plugin config for EAS ([#458](https://github.com/maplibre/maplibre-react-native/issues/458)) ([0d54b46](https://github.com/maplibre/maplibre-react-native/commit/0d54b46da0af354ebaaddba3abe762bb9782a2d9))
- expo-app should load library from workspace:. ([016b44a](https://github.com/maplibre/maplibre-react-native/commit/016b44aa45a3421544f1ebb658ec97628bb90521))
- group dependabot commits by core, dev and example ([#165](https://github.com/maplibre/maplibre-react-native/issues/165)) ([b697978](https://github.com/maplibre/maplibre-react-native/commit/b697978553ee429c04e64ac685465c8355500e04))
- keep ts-ignore for headingIcon in library [#476](https://github.com/maplibre/maplibre-react-native/issues/476) ([#477](https://github.com/maplibre/maplibre-react-native/issues/477)) ([ef62454](https://github.com/maplibre/maplibre-react-native/commit/ef6245431c78bb20be3a3b09dd81d89ceda60d1b))
- make MarkerView props with defaults optional ([#460](https://github.com/maplibre/maplibre-react-native/issues/460)) ([185cf3e](https://github.com/maplibre/maplibre-react-native/commit/185cf3e75fb947634530ef7ee5c2085fd8a2e414))
- plugin for debug simulator ([#164](https://github.com/maplibre/maplibre-react-native/issues/164)) ([06b23d4](https://github.com/maplibre/maplibre-react-native/commit/06b23d48732e093f1eb5056439f3a08d0f2f84fc))
- remove AbortController test mock ([#403](https://github.com/maplibre/maplibre-react-native/issues/403)) ([698b558](https://github.com/maplibre/maplibre-react-native/commit/698b558007d8b4bea3a6198a6417f26eb157053d))
- round compass margins and attribution position to nearest integers [android] ([#294](https://github.com/maplibre/maplibre-react-native/issues/294)) ([c89c842](https://github.com/maplibre/maplibre-react-native/commit/c89c842778cfb91ee3f3424de35515060903f910))
- setMaxAnimationFps on null ([#440](https://github.com/maplibre/maplibre-react-native/issues/440)) ([2884256](https://github.com/maplibre/maplibre-react-native/commit/288425645ce979a0526a69e1f386a5d6dc68a764))
- style expressions ([#466](https://github.com/maplibre/maplibre-react-native/issues/466)) ([2202908](https://github.com/maplibre/maplibre-react-native/commit/2202908e01474f64e704604c89ecd475d3844b30))
- updated Mapbox callstack check for iOS custom headers to check for MapLibre instead ([#461](https://github.com/maplibre/maplibre-react-native/issues/461)) ([a6d6216](https://github.com/maplibre/maplibre-react-native/commit/a6d6216f3dd3b368dfed01a42a3e657f64c1f832))
- use UIManager exported from react-native ([#511](https://github.com/maplibre/maplibre-react-native/issues/511)) ([a4030b5](https://github.com/maplibre/maplibre-react-native/commit/a4030b5906d47d12df74d02088fb12ee1f2380c1))
- yarn implementation ([#419](https://github.com/maplibre/maplibre-react-native/issues/419)) ([39233b1](https://github.com/maplibre/maplibre-react-native/commit/39233b13a2b671f01cb0e903806544655cadee08))

### Continuous Integration

- add semantic release ([#526](https://github.com/maplibre/maplibre-react-native/issues/526)) ([069b6c5](https://github.com/maplibre/maplibre-react-native/commit/069b6c564aa92b0c4019a714142c104190b838ed))

### Features

- align react and react-native versions for development ([b92abfe](https://github.com/maplibre/maplibre-react-native/commit/b92abfe3e505368f5c39632ee32a0ed352d6706d))
- configure packages/examples ([c4510c3](https://github.com/maplibre/maplibre-react-native/commit/c4510c3be600fddc21f5044834c7f2f7b652c246))
- extract android UserLocation FPS ([#428](https://github.com/maplibre/maplibre-react-native/issues/428)) ([8c0abaa](https://github.com/maplibre/maplibre-react-native/commit/8c0abaa7c61ee38720897047236d98344c23ebce))
- make Camera pure ([#471](https://github.com/maplibre/maplibre-react-native/issues/471)) ([23ecf88](https://github.com/maplibre/maplibre-react-native/commit/23ecf8884aeac5c2137a90b280ad5f83abd18e31))
- MapLibre Android SDK 11.5.0 ([#455](https://github.com/maplibre/maplibre-react-native/issues/455)) ([042b759](https://github.com/maplibre/maplibre-react-native/commit/042b75983e8377d2bef844d03ccd0080bbf7e539))
- monorepo configuration ([343e7ac](https://github.com/maplibre/maplibre-react-native/commit/343e7accc963053b68c053298f6c68ababf9db07))
- mv example packages/react-native-app ([5c9d3d0](https://github.com/maplibre/maplibre-react-native/commit/5c9d3d01b8eeb93adfae3ea9e565bb9e20b09421))
- mv examples, styles, assets, utils and scenes to packages/examples ([13600fe](https://github.com/maplibre/maplibre-react-native/commit/13600feb2aca29375357b07378cb70cf56fa71b3))
- packages/expo-app ([c01abd5](https://github.com/maplibre/maplibre-react-native/commit/c01abd589f245999ce13fe2095d168e81f830981))
- setup build step ([#504](https://github.com/maplibre/maplibre-react-native/issues/504)) ([a017d64](https://github.com/maplibre/maplibre-react-native/commit/a017d641444aec1ebb2474ed96f82dee9f589774))
- shared dependencies through packages/examples ([01a9586](https://github.com/maplibre/maplibre-react-native/commit/01a95864d32c7156248ed184975abc48b0f5b2f9))
- support new arch through interop layer ([#483](https://github.com/maplibre/maplibre-react-native/issues/483)) ([951e9cf](https://github.com/maplibre/maplibre-react-native/commit/951e9cfe3baea29053b39c14a8598065140d666c))
- update maplibre native version ([#61](https://github.com/maplibre/maplibre-react-native/issues/61)) ([25c418a](https://github.com/maplibre/maplibre-react-native/commit/25c418a612c731e43f432d7e7b0650e88b57a411))
- upgrade turf to v7 and remove geo utils ([#478](https://github.com/maplibre/maplibre-react-native/issues/478)) ([a45fc55](https://github.com/maplibre/maplibre-react-native/commit/a45fc558cd49cc28ced40a572851be7136419359))

### BREAKING CHANGES

- Upgrade native packages and migrate components
- Changes to `Camera` component
  - Removed `allowUpdates` prop
  - Removed `triggerKey` prop
  - Set default `animationMode` for controlled `Camera` to `CameraMode.None`

# 10.0.0-alpha.29

- ci: fail on lint warning ([#522](https://github.com/maplibre/maplibre-react-native/pull/522))
- fix: allow MapView and Images to have no children ([#521](https://github.com/maplibre/maplibre-react-native/pull/521))
- docs: reformat changelog ([#520](https://github.com/maplibre/maplibre-react-native/pull/520))
- refactor: rename `RCTMLN` to `MLRN` ([#519](https://github.com/maplibre/maplibre-react-native/pull/519))
- ci: improve workflows ([#513](https://github.com/maplibre/maplibre-react-native/pull/513))

# 10.0.0-alpha.28

- feat: setup build step ([#504](https://github.com/maplibre/maplibre-react-native/pull/504))

# 10.0.0-alpha.27

- fix: use UIManager exported from react-native ([#511](https://github.com/maplibre/maplibre-react-native/pull/511))

# 10.0.0-alpha.26

- chore: upgrade Expo SDK 52 ([489](https://github.com/maplibre/maplibre-react-native/pull/489))
- chore: remove pre commit ([#491](https://github.com/maplibre/maplibre-react-native/pull/491))
- docs: improve formatting ([#490](https://github.com/maplibre/maplibre-react-native/pull/490))

# 10.0.0-alpha.25

- feat: make Camera pure ([#471](https://github.com/maplibre/maplibre-react-native/pull/471))
- docs: update scripts to TypeScript ([#484](https://github.com/maplibre/maplibre-react-native/pull/484))

# 10.0.0-alpha.24

- feat: support new arch through interop layer ([#483](https://github.com/maplibre/maplibre-react-native/pull/483))

# 10.0.0-alpha.23

- fix: keep ts-ignore for headingIcon in library ([#477](https://github.com/maplibre/maplibre-react-native/pull/477))
- feat: upgrade turf to v7 and remove geo utils ([#478](https://github.com/maplibre/maplibre-react-native/pull/478))
- docs: improve guides and branding ([#475](https://github.com/maplibre/maplibre-react-native/pull/475))
- chore: improve examples monorepo setup with reusable App ([#474](https://github.com/maplibre/maplibre-react-native/pull/474))
- chore: remove react native elements from examples ([#472](https://github.com/maplibre/maplibre-react-native/pull/472))

# 10.0.0-alpha.22

- chore: configure jest to use with ts ([#470](https://github.com/maplibre/maplibre-react-native/pull/470))
- refactor: switch many examples to TypeScript ([#469](https://github.com/maplibre/maplibre-react-native/pull/469))
- chore: eslint formatting and improve scripts ([#467](https://github.com/maplibre/maplibre-react-native/pull/467))
- fix: allow resetting contentInset with 0 ([#468](https://github.com/maplibre/maplibre-react-native/pull/468))

# 10.0.0-alpha.21

- fix: Call requestProgress when getting pack status on IOS + example improvement ([#445](https://github.com/maplibre/maplibre-react-native/pull/445))

# 10.0.0-alpha.20

- fix: fix style expressions, revert changes to scripts/autogenHelpers/globals.js ([#466](https://github.com/maplibre/maplibre-react-native/pull/466))

# 10.0.0-alpha.19

- feat: MapLibre Android SDK 11.5.0 ([#455](https://github.com/maplibre/maplibre-react-native/pull/455))

# 10.0.0-alpha.18

- fix: make MarkerView props with defaults optional ([#460](https://github.com/maplibre/maplibre-react-native/pull/460))
- fix: updated Mapbox callstack check for iOS custom headers to check for MapLibre instead ([#461](https://github.com/maplibre/maplibre-react-native/pull/461))

# 10.0.0-alpha.17

- fix: add generic expo plugin to remove Duplicated Signature in Xcode 15/16 ([#453](https://github.com/maplibre/maplibre-react-native/pull/453))

# 10.0.0-alpha.16

- fix: another attempt to disable code signing ([#451](https://github.com/maplibre/maplibre-react-native/pull/451))

# 10.0.0-alpha.15

- fix: disable code signing for release builds ([#450](https://github.com/maplibre/maplibre-react-native/pull/450))

# 10.0.0-alpha.14

- fix: disable library code signing ([#447](https://github.com/maplibre/maplibre-react-native/pull/447))
- feat: feat: yarn monorepo ([#441](https://github.com/maplibre/maplibre-react-native/pull/441))

# 10.0.0-alpha.13

- fix: setMaxAnimationFps on null ([#440](https://github.com/maplibre/maplibre-react-native/pull/440))

# 10.0.0-alpha.12

- Specify in install.md the correct SPM variable name to use a different native iOS library version ([#438](https://github.com/maplibre/maplibre-react-native/pull/438))
- Remove deprecated defaultProps for functional component ([#431](https://github.com/maplibre/maplibre-react-native/pull/431))
- feat: extract android UserLocation FPS ([#428](https://github.com/maplibre/maplibre-react-native/pull/428))

# 10.0.0-alpha.11

- chore: bump maplibre native ios to 6.5.4 ([#437](https://github.com/maplibre/maplibre-react-native/pull/437))

# 10.0.0-alpha.10

- fix: move @types/ packages to deps and remove assets.d.ts ([#423](https://github.com/maplibre/maplibre-react-native/pull/423))

# 10.0.0-alpha.9

- fix: yarn, eslint and prettier implementation ([#419](https://github.com/maplibre/maplibre-react-native/pull/419))
- fix: typescript errors and add typescript:check to GitHub Actions ([#418](https://github.com/maplibre/maplibre-react-native/pull/418))

# 10.0.0-alpha.8

- feat: Updated Android SDK from 10.2.0 to 11.0.1 ([#412](https://github.com/maplibre/maplibre-react-native/pull/412))

# 10.0.0-alpha.7

- feat:[Migrate MapView to react function component ([#408](https://github.com/maplibre/maplibre-react-native/pull/408))

# 10.0.0-alpha.6

- fix: cameraRef?.current?.setCamera causing markerpoint get detached from maps-base ([#409](https://github.com/maplibre/maplibre-react-native/issues/409))
- fix: round compass margins and attribution position to nearest integers on android ([#294](https://github.com/maplibre/maplibre-react-native/pull/294))

# 10.0.0-alpha.5

- Fix: remove AbortController test mock ([#403](https://github.com/maplibre/maplibre-react-native/pull/403))
- Fix: ExpoPlugin after Class renaming ([#405](thttps://github.com/maplibre/maplibre-react-native/pull/405))
- Fix: android example crashing on launch ([#372](https://github.com/maplibre/maplibre-react-native/pull/372))

# 10.0.0-alpha.4

- Update maplibre-native to use [new metal renderer on iOS](https://github.com/maplibre/maplibre-native/releases/tag/ios-v6.4.0)

# 10.0.0-alpha.3

- fix: Remove unused import breaking react-native 0.74.0 ([#365](https://github.com/maplibre/maplibre-react-native/pull/365))
- chore: resolve remaining dependabot ([#298](https://github.com/maplibre/maplibre-react-native/pull/298))
- chore: update dev dependencies ([#262](https://github.com/maplibre/maplibre-react-native/pull/262))

# 10.0.0-alpha.2

- fix: Duplicated Signature issue with Xcode 15 ([#238](https://github.com/maplibre/maplibre-react-native/pull/238))
- Update download-style-spec.sh ([#163](https://github.com/maplibre/maplibre-react-native/pull/163))
- Update react-maplibre ([#34](https://github.com/maplibre/maplibre-react-native/issues/34))
- chore: update support libraries ([#121](https://github.com/maplibre/maplibre-react-native/pull/121))
- fix: correct types in MapView ([#268])(https://github.com/maplibre/maplibre-react-native/pull/268))

# 10.0.0-alpha.1

- fix: plugin for debug simulator ([#164](https://github.com/maplibre/maplibre-react-native/pull/164))

# 10.0.0-alpha.0

- chore: update detox ([#207](https://github.com/maplibre/maplibre-react-native/pull/207))
- chore: update expo-config and expo-scripts ([#47](https://github.com/maplibre/maplibre-react-native/pull/104), [#69](https://github.com/maplibre/maplibre-react-native/pull/69))
- chore: update prettier and eslint-plugin-prettier ([#111](https://github.com/maplibre/maplibre-react-native/pull/111))
- feat: **breaking** migrate repo to typescript ([#55](https://github.com/maplibre/maplibre-react-native/pull/55))

# 9.1.0

- Update react to 18.2.0 and react-native to 0.72.1. ([#49](https://github.com/maplibre/maplibre-react-native/pull/49))
- fix(markerview): make PointAnnotationProps component extend ViewProps ([#41](https://github.com/maplibre/maplibre-react-native/issues/41))
- Fix build issue on iOS ([#29](https://github.com/maplibre/maplibre-react-native/issues/29))
- Add clusterProperties to ShapeSource ([#46](https://github.com/maplibre/maplibre-react-native/pull/46))

# 9.0.0

- Completed fork from RNMapbox, removed support for the proprietary Mapbox SDK, and updated to the latest MapLibre GL Native SDKs for iOS and Android.
- Breaking changes: Mapbox-specific names have been renamed to MapLibre.
