# MapLibre React Native

React Native bindings to MapLibre Native for Android and iOS, written in TypeScript, Kotlin and Objective-C(++). v11 supports only React Native's new architecture (Fabric and TurboModules).

This is a Yarn 4 workspaces monorepo:

- `package/`: the published library (`src/`, `android/`, `ios/`, Expo config plugin in `src/plugin/`)
- `scripts/`: codegen for styles and docs
- `examples/shared/`: example scenes, used by both `examples/react-native-app/` (preferred for development) and `examples/expo-app/`
- `docs/`: Docusaurus site

Read `CONTRIBUTING.md` when setting up an IDE, upgrading MapLibre Native, or testing an unreleased version in another project.

## Commands

Run from the repository root. Use the Node version in `.nvmrc` and enable Yarn through `corepack enable`.

```bash
yarn install
yarn lint                       # TypeScript and ESLint in all workspaces, 0 warnings allowed
yarn test                       # All Jest tests
yarn test Camera                # Only test files matching "Camera"
yarn codegen                    # Regenerate styles and docs
yarn format                     # Prettier, clang-format and ktlint
yarn package prepack            # Build the library to package/lib
yarn docs build                 # Build the docs site

yarn examples:react-native start            # Metro
yarn examples:react-native android
yarn examples:react-native ios:pod-install  # First run, or after Podfile or native dependency changes
yarn examples:react-native ios
```

The example apps consume the library source directly: TypeScript changes hot reload, native changes need an app rebuild.

`yarn format` and `yarn codegen` need `clang-format` and `ktlint` installed to format native code. Codegen silently skips native formatting when they are missing, which leaves large unrelated diffs in the generated native files.

## Before finishing a change

- TypeScript changed: `yarn lint` and `yarn test`
- TSDoc, public types, `MapViewNativeComponent.ts` or `scripts/` changed: `yarn codegen`, and include the regenerated files
- Kotlin or Objective-C changed: format it, then rebuild the example app on the affected platform. Jest mocks all native code, so it cannot catch native regressions.
- Behavior changed: cover both Android and iOS, or state which platform is missing

## Generated files

Files with a `DO NOT MODIFY` header are overwritten by `yarn codegen`. Edit their source instead:

| Generated                                                                                                 | Source                                                                           |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `package/src/types/MapLibreRNStyles.ts`, `package/src/utils/getStylePropertyType.ts`                      | `scripts/src/styles/ts/`                                                         |
| `MLRNStyle.h` and `MLRNStyle.m` in `package/ios/components/layer/style/`                                  | `scripts/src/styles/ios/`                                                        |
| `MLRNStyleFactory.kt` in `package/android/src/main/java/org/maplibre/reactnative/components/layer/style/` | `scripts/src/styles/android/`                                                    |
| `package/src/components/map/AndroidTextureMapViewNativeComponent.ts`                                      | `MapViewNativeComponent.ts` in the same directory                                |
| `docs/content/components/`, `docs/content/modules/`, `docs/content/types/`                                | TSDoc in `package/src/components/`, `package/src/modules/`, `package/src/types/` |

- Style properties come from `@maplibre/maplibre-gl-style-spec`, limited to those supported by the configured MapLibre Native versions on both platforms. Run `yarn codegen` after changing either native version.

## Architecture

- **Components** pair a public component (`Camera.tsx`) with a Fabric spec (`CameraNativeComponent.ts`). Imperative ref methods go through a TurboModule spec next to it (`NativeCameraModule.ts`), exposed with `useImperativeHandle`.
- **Modules** pair a public manager (`OfflineManager.ts`) with a TurboModule spec (`NativeOfflineModule.ts`).
- **Layers** are all rendered by the single `Layer` component, selected by its `type` prop. New code uses `paint` and `layout` with style spec names (`"fill-color"`); the `style` prop is deprecated and will be removed in v12.
- **Sources** pass their id as `source` to their direct children, so a nested `Layer` needs no `source` prop.
- **Android location** has two interchangeable engines, `location-engine-default` and `location-engine-google` in `package/android/src/main/`. Only one is compiled, so change both together.

Some native names differ from the public ones: `ViewAnnotation` is `MLRNPointAnnotation`, `Marker` is `MLRNMarkerView`, and `Map` is `MLRNMapView`.

## Adding a component or module

1. Add the TypeScript component or manager and its codegen spec in `package/src/`.
2. Implement it on Android and register it in `MLRNPackage.kt`.
3. Implement it on iOS. For a component, add its `*ComponentView` to `codegenConfig.ios.componentProvider` in `package/package.json`.
4. Export it from `package/src/index.ts` and add it to `package/src/__tests__/exports.ts`.
5. Mock new native modules in `package/src/__tests__/__mocks__/NativeModules.mock.ts` and add unit tests.
6. Add a scene in `examples/shared/src/examples/` and export it from the `index.ts` there.
7. Write TSDoc for the public API and run `yarn codegen`.

## Conventions

- Prefix native classes and modules with `MLRN`.
- Use named exports. Default exports are reserved for codegen specs and the Expo plugin.
- Name props `ComponentProps` and refs `ComponentRef`. Follow MapLibre terminology, such as `bearing` and `pitch`.
- Write TSDoc on all public API, since it becomes the documentation.
- Use inline comments only for non-obvious decisions and workarounds.
- In library tests, `@maplibre/maplibre-react-native` resolves to the public exports and `@/` to `package/src/`. In the examples, `@/` resolves to `examples/shared/src/`.

## End-to-end tests

Maestro flows in `examples/react-native-app/e2e/tests/` drive scenes in `examples/shared/src/examples/e2e/`. A flow finds its scene through `TEST_GROUP` and `TEST_NAME`, so copy an existing pair, such as `getZoom.yml` and `GetZoom.tsx`, and export the scene from its `index.ts`.

With the React Native example app running on an emulator or simulator:

```bash
maestro test ./examples/react-native-app/e2e/tests
maestro test ./examples/react-native-app/e2e/tests/map/getZoom.yml
```

## Pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/) for commits and PR titles. semantic-release derives versions and the changelog from them, so leave `CHANGELOG.md` and the package version alone.
- Follow the [MapLibre AI Policy](https://github.com/maplibre/maplibre/blob/main/AI_POLICY.md): disclose AI usage in the PR, and have the contributor verify generated content before requesting a review.
- On non-draft PRs, autofix.ci runs codegen and the formatters and may push a commit. Pull before continuing work on the branch.
