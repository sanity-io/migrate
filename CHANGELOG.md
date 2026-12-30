# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.1.0](https://github.com/sanity-io/migrate/compare/migrate-v8.0.6...migrate-v8.1.0) (2026-12-30)


### Features

* **migration:** retry rate-limited requests while avoiding uncertain mutation replays ([1704a2f](https://github.com/sanity-io/migrate/commit/1704a2feab81235ef24abc26f69d1ddd7dbebf63))

## [8.0.6](https://github.com/sanity-io/migrate/compare/migrate-v8.0.5...migrate-v8.0.6) (2026-12-08)


### Bug Fixes

* **deps:** allow @sanity/types and @sanity/util v7 ([#120](https://github.com/sanity-io/migrate/issues/120)) ([a6143de](https://github.com/sanity-io/migrate/commit/a6143defd62773ee902ed8e634f47ee2c6ee723b))

## [8.0.5](https://github.com/sanity-io/migrate/compare/migrate-v8.0.4...migrate-v8.0.5) (2026-09-21)


### Bug Fixes

* **deps:** update sanity-tooling ([#114](https://github.com/sanity-io/migrate/issues/114)) ([ff0f8ab](https://github.com/sanity-io/migrate/commit/ff0f8ab66e72bd93f8785716e090aec7c4b8ad57))

## [8.0.4](https://github.com/sanity-io/migrate/compare/migrate-v8.0.3...migrate-v8.0.4) (2026-09-17)


### Bug Fixes

* replace debug with obug ([#108](https://github.com/sanity-io/migrate/issues/108)) ([316c40e](https://github.com/sanity-io/migrate/commit/316c40e4f9c7bbc6b7819af93c51cded6cdeb573))
* swap internal `tar-webstream` with `modern-tar` ([#109](https://github.com/sanity-io/migrate/issues/109)) ([1093274](https://github.com/sanity-io/migrate/commit/109327499a7eea942113c44d8c017e4b912a322f))

## [8.0.3](https://github.com/sanity-io/migrate/compare/migrate-v8.0.2...migrate-v8.0.3) (2026-09-11)


### Bug Fixes

* **deps:** update @sanity/client to 8.6.1 ([#106](https://github.com/sanity-io/migrate/issues/106)) ([15e9c80](https://github.com/sanity-io/migrate/commit/15e9c803143a2bb5f501a44362aa321d6b9f0300))
* **deps:** update sanity-tooling ([#104](https://github.com/sanity-io/migrate/issues/104)) ([f929953](https://github.com/sanity-io/migrate/commit/f9299533aef1df751c632e575376d4f00d8725ab))

## [8.0.2](https://github.com/sanity-io/migrate/compare/migrate-v8.0.1...migrate-v8.0.2) (2026-08-10)


### Bug Fixes

* **fs-webstream:** end the stream when a buffer file read is aborted ([8f5d170](https://github.com/sanity-io/migrate/commit/8f5d170445696a45a0c8cd71504ef7688caf1a57))
* **runner:** record each transaction as it commits ([7e9960a](https://github.com/sanity-io/migrate/commit/7e9960a63db4d4bb16cc7393d2b3e6a5bd925496))
* **runner:** report indeterminate request failures as unknown outcome ([ebfee9a](https://github.com/sanity-io/migrate/commit/ebfee9a5d06b454171d26f57a1a672690a262e65))
* **runner:** submit every transaction with a client-generated id ([8bb8176](https://github.com/sanity-io/migrate/commit/8bb8176079ef574d8f1ef2645eeceac717ad6115))

## [8.0.1](https://github.com/sanity-io/migrate/compare/migrate-v8.0.0...migrate-v8.0.1) (2026-07-24)


### Bug Fixes

* **deps:** bump groq-js from ^1.30.2 to ^2.0.0 ([#97](https://github.com/sanity-io/migrate/issues/97)) ([b22077d](https://github.com/sanity-io/migrate/commit/b22077de9851c4070a7812c874543801ba611bfe))

## [8.0.0](https://github.com/sanity-io/migrate/compare/migrate-v7.0.3...migrate-v8.0.0) (2026-07-15)


### ⚠ BREAKING CHANGES

* This module now required node 22.12 or higher to run

### Features

* remove bundled CLI commands, drop node 20 support ([#92](https://github.com/sanity-io/migrate/issues/92)) ([78e347b](https://github.com/sanity-io/migrate/commit/78e347b57f451a376e54b9589d64b302d320e401))

## [7.0.3](https://github.com/sanity-io/migrate/compare/migrate-v7.0.2...migrate-v7.0.3) (2026-06-15)


### Bug Fixes

* **deps:** update sanity-tooling ([#89](https://github.com/sanity-io/migrate/issues/89)) ([ff9e8ea](https://github.com/sanity-io/migrate/commit/ff9e8ea1c2e2bf3da592d41ab6ab7ed6052304b8))

## [7.0.2](https://github.com/sanity-io/migrate/compare/migrate-v7.0.1...migrate-v7.0.2) (2026-06-11)


### Bug Fixes

* **deps:** bump sanity monorepo dependencies to 6.x ([#87](https://github.com/sanity-io/migrate/issues/87)) ([e935d31](https://github.com/sanity-io/migrate/commit/e935d31df34178bb86e0fd89cf9a0a5385dc02d5))

## [7.0.1](https://github.com/sanity-io/migrate/compare/migrate-v7.0.0...migrate-v7.0.1) (2026-06-04)


### Bug Fixes

* **deps:** update oclif-tooling to ^4.23.10 ([#79](https://github.com/sanity-io/migrate/issues/79)) ([cc43d68](https://github.com/sanity-io/migrate/commit/cc43d6835582f972c8191e787e4c7a954c8af514))
* **deps:** update sanity-tooling ([#80](https://github.com/sanity-io/migrate/issues/80)) ([00278c7](https://github.com/sanity-io/migrate/commit/00278c7e2fe86cc28659a016064af6a513d4ee90))

## [7.0.0](https://github.com/sanity-io/migrate/compare/migrate-v6.1.2...migrate-v7.0.0) (2026-06-04)


### ⚠ BREAKING CHANGES

* Update @sanity/cli-core peer dependency to ^2.

### Features

* support vite 8 ([#77](https://github.com/sanity-io/migrate/issues/77)) ([0743770](https://github.com/sanity-io/migrate/commit/074377096823772b2ef0da1603c9ed5157e26a52))

## [6.1.2](https://github.com/sanity-io/migrate/compare/migrate-v6.1.1...migrate-v6.1.2) (2026-04-30)


### Bug Fixes

* **deps:** update dependency oclif to ^4.23.0 ([#70](https://github.com/sanity-io/migrate/issues/70)) ([eb17a6f](https://github.com/sanity-io/migrate/commit/eb17a6f3804301f882bf3f7eb0bf6d643d05c365))
* **deps:** update sanity-tooling ([#69](https://github.com/sanity-io/migrate/issues/69)) ([a128247](https://github.com/sanity-io/migrate/commit/a1282477ea796a404aabd9cc3b911bec70230c32))

## [6.1.1](https://github.com/sanity-io/migrate/compare/migrate-v6.1.0...migrate-v6.1.1) (2026-03-31)


### Bug Fixes

* **deps:** update sanity-tooling ([#66](https://github.com/sanity-io/migrate/issues/66)) ([d32ee65](https://github.com/sanity-io/migrate/commit/d32ee651fc77a123b608edfcad23b78e07c92bd1))

## [6.1.0](https://github.com/sanity-io/migrate/compare/migrate-v6.0.0...migrate-v6.1.0) (2026-03-19)


### Features

* use plural cli topic, with singular aliases ([#60](https://github.com/sanity-io/migrate/issues/60)) ([b27d810](https://github.com/sanity-io/migrate/commit/b27d810586ffc12c6c2737ce33ec9f953f0277ff))


### Bug Fixes

* remove lodash-es dependency ([#62](https://github.com/sanity-io/migrate/issues/62)) ([bdd0335](https://github.com/sanity-io/migrate/commit/bdd03358d7fbf22a40583213b3366b5c6ef285f0))

## [6.0.0](https://github.com/sanity-io/migrate/compare/migrate-v5.2.5...migrate-v6.0.0) (2026-03-10)


### ⚠ BREAKING CHANGES

* Removes the standalone migrate CLI command. Use `sanity migration` instead

### Features

* Removes the standalone migrate CLI command. Use `sanity migration` instead ([05701e3](https://github.com/sanity-io/migrate/commit/05701e321ab142cd19432f64f851c152e4bdc9cc))


### Bug Fixes

* **deps:** update cli tooling and use importModule ([#51](https://github.com/sanity-io/migrate/issues/51)) ([e8ed5bc](https://github.com/sanity-io/migrate/commit/e8ed5bcc8c10f1e87fd402a95f655c9e9c0a43be))
* **deps:** update dependency get-tsconfig to ^4.13.6 ([#45](https://github.com/sanity-io/migrate/issues/45)) ([a8787e4](https://github.com/sanity-io/migrate/commit/a8787e4a60213b87eb961b44668ca275cac4b974))
* **deps:** update oclif-tooling ([#55](https://github.com/sanity-io/migrate/issues/55)) ([ea05c6b](https://github.com/sanity-io/migrate/commit/ea05c6b300062e71a9fb0d3713f32e93ecb01f13))
* **deps:** update sanity-tooling ([#46](https://github.com/sanity-io/migrate/issues/46)) ([cfd4063](https://github.com/sanity-io/migrate/commit/cfd4063975b1fef95ef709c83ffaf6c25e64d64b))
* **deps:** update sanity-tooling ([#56](https://github.com/sanity-io/migrate/issues/56)) ([7b8fc05](https://github.com/sanity-io/migrate/commit/7b8fc05561142d032b140131f12e8e8ed0bd751c))


### Documentation

* add CONTRIBUTING.md ([#54](https://github.com/sanity-io/migrate/issues/54)) ([5c50f32](https://github.com/sanity-io/migrate/commit/5c50f32d8bdafcbc5dabcac3ab29172c3a6a02a6))

## [5.2.5](https://github.com/sanity-io/migrate/compare/migrate-v5.2.4...migrate-v5.2.5) (2026-02-18)


### Bug Fixes

* **deps:** update dependency oclif to ^4.22.79 ([#43](https://github.com/sanity-io/migrate/issues/43)) ([5478a3a](https://github.com/sanity-io/migrate/commit/5478a3a03208589af71d2d0d3aec42012e6950ee))
* **deps:** update sanity-tooling ([#36](https://github.com/sanity-io/migrate/issues/36)) ([5b7ae61](https://github.com/sanity-io/migrate/commit/5b7ae6141e2fbec92c5fec60d5b34c42ab811334))
* move @sanity/eslint-config-cli to dev dependencies ([#37](https://github.com/sanity-io/migrate/issues/37)) ([a5e9db0](https://github.com/sanity-io/migrate/commit/a5e9db06b8777e6aed5cb5a608d51f0359434de9))

## [5.2.4](https://github.com/sanity-io/migrate/compare/migrate-v5.2.3...migrate-v5.2.4) (2026-02-11)


### Bug Fixes

* **deps:** update cli-core and cli-test package ([#30](https://github.com/sanity-io/migrate/issues/30)) ([db7a72b](https://github.com/sanity-io/migrate/commit/db7a72b69661aad783a8e4449962951c2392ee47))
* **deps:** update dependency lodash-es to ^4.17.23 ([#27](https://github.com/sanity-io/migrate/issues/27)) ([acbb1af](https://github.com/sanity-io/migrate/commit/acbb1afc3b8e45864886441cf95e736022a8973a))
* **deps:** update dependency oclif to ^4.22.77 ([#34](https://github.com/sanity-io/migrate/issues/34)) ([ff1748b](https://github.com/sanity-io/migrate/commit/ff1748babac721a5f0f60a7331635f23adaeb760))

## [5.2.3](https://github.com/sanity-io/migrate/compare/migrate-v5.2.2...migrate-v5.2.3) (2026-01-27)


### Bug Fixes

* **deps:** update oclif-tooling ([#26](https://github.com/sanity-io/migrate/issues/26)) ([8b613d1](https://github.com/sanity-io/migrate/commit/8b613d11951d034bf264cbec752c893236f92bbf))
* **deps:** update sanity-tooling ([#24](https://github.com/sanity-io/migrate/issues/24)) ([a014896](https://github.com/sanity-io/migrate/commit/a014896c02cf26eb806da821a2ddd2d774ca7665))

## [5.2.2](https://github.com/sanity-io/migrate/compare/migrate-v5.2.1...migrate-v5.2.2) (2026-01-14)


### Bug Fixes

* fixes issue where spinner was not showing when running migration ([1b83d3c](https://github.com/sanity-io/migrate/commit/1b83d3c9e6a23da440dfecd187d534e792d193dd))

## [5.2.1](https://github.com/sanity-io/migrate/compare/migrate-v5.2.0...migrate-v5.2.1) (2026-01-05)


### Bug Fixes

* fixes issues with package paths and rename bin ([#16](https://github.com/sanity-io/migrate/issues/16)) ([5b8333c](https://github.com/sanity-io/migrate/commit/5b8333c5c62e4e27197ea6fd83797871490e479a))

## [5.2.0](https://github.com/sanity-io/migrate/compare/migrate-v5.1.0...migrate-v5.2.0) (2025-12-24)


### Features

* add migration commands ([#2](https://github.com/sanity-io/migrate/issues/2)) ([fedee99](https://github.com/sanity-io/migrate/commit/fedee991d2b904221c64758431ad5e68c7a548d6))


### Bug Fixes

* fixes build and linting issues ([#1](https://github.com/sanity-io/migrate/issues/1)) ([79a4450](https://github.com/sanity-io/migrate/commit/79a44501f5c45cc84864fd0e320dc1bed0e19f4c))
* imports in the migration templates ([#10](https://github.com/sanity-io/migrate/issues/10)) ([ab0f5be](https://github.com/sanity-io/migrate/commit/ab0f5be74d144e98765f96fcc1bc4495291c5e0a))

## [5.1.0](https://github.com/sanity-io/sanity/compare/v5.0.1...v5.1.0) (2025-12-22)

**Note:** Version bump only for package @sanity/migrate

## [5.0.1](https://github.com/sanity-io/sanity/compare/v5.0.0...v5.0.1) (2025-12-17)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.24.0 ([#11534](https://github.com/sanity-io/sanity/issues/11534)) ([e1c46d5](https://github.com/sanity-io/sanity/commit/e1c46d572cf703090eb4fd224486ebab1e6b9b4b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [5.0.0](https://github.com/sanity-io/sanity/compare/v4.22.0...v5.0.0) (2025-12-16)

**Note:** Version bump only for package @sanity/migrate

## [4.22.0](https://github.com/sanity-io/sanity/compare/v4.21.1...v4.22.0) (2025-12-16)

**Note:** Version bump only for package @sanity/migrate

## [4.21.1](https://github.com/sanity-io/sanity/compare/v4.21.0...v4.21.1) (2025-12-11)

**Note:** Version bump only for package @sanity/migrate

## [4.21.0](https://github.com/sanity-io/sanity/compare/v4.20.3...v4.21.0) (2025-12-09)

### Bug Fixes

* **deps:** update dependency @sanity/mutate to ^0.15.0 ([#11412](https://github.com/sanity-io/sanity/issues/11412)) ([1e8b786](https://github.com/sanity-io/sanity/commit/1e8b7865862c2bddbad3bda3fc4d54d40bde613c)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* **deps:** update dependency groq-js to ^1.23.0 ([#11429](https://github.com/sanity-io/sanity/issues/11429)) ([b100ba4](https://github.com/sanity-io/sanity/commit/b100ba48cf49f31c0230c92095450aa0690e7d4b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.20.3](https://github.com/sanity-io/sanity/compare/v4.20.2...v4.20.3) (2025-12-04)

**Note:** Version bump only for package @sanity/migrate

## [4.20.2](https://github.com/sanity-io/sanity/compare/v4.20.1...v4.20.2) (2025-12-04)

**Note:** Version bump only for package @sanity/migrate

## [4.20.1](https://github.com/sanity-io/sanity/compare/v4.20.0...v4.20.1) (2025-12-03)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.22.0 ([#11366](https://github.com/sanity-io/sanity/issues/11366)) ([6976b77](https://github.com/sanity-io/sanity/commit/6976b77295f0959abc588fe24dbd45e246d4b217)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* ERR_REQUIRE_CYCLE_MODULE on older node, and windows resolve regression ([#11385](https://github.com/sanity-io/sanity/issues/11385)) ([bfaa1c7](https://github.com/sanity-io/sanity/commit/bfaa1c7710e4d0c2f422689ca107a7f84c37c763)) by Cody Olsen (81981+stipsan@users.noreply.github.com)

## [4.20.0](https://github.com/sanity-io/sanity/compare/v4.19.0...v4.20.0) (2025-12-02)

**Note:** Version bump only for package @sanity/migrate

## [4.19.0](https://github.com/sanity-io/sanity/compare/v4.18.0...v4.19.0) (2025-11-25)

**Note:** Version bump only for package @sanity/migrate

## [4.18.0](https://github.com/sanity-io/sanity/compare/v4.17.0...v4.18.0) (2025-11-21)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.21.0 ([#11216](https://github.com/sanity-io/sanity/issues/11216)) ([fc8f483](https://github.com/sanity-io/sanity/commit/fc8f4832c1a80162bdc54a229f66c3af911a3d21)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.17.0](https://github.com/sanity-io/sanity/compare/v4.16.0...v4.17.0) (2025-11-20)

**Note:** Version bump only for package @sanity/migrate

## [4.16.0](https://github.com/sanity-io/sanity/compare/v4.15.0...v4.16.0) (2025-11-18)

**Note:** Version bump only for package @sanity/migrate

## [4.15.0](https://github.com/sanity-io/sanity/compare/v4.14.2...v4.15.0) (2025-11-11)

**Note:** Version bump only for package @sanity/migrate

## [4.14.2](https://github.com/sanity-io/sanity/compare/v4.14.1...v4.14.2) (2025-11-07)

**Note:** Version bump only for package @sanity/migrate

## [4.14.1](https://github.com/sanity-io/sanity/compare/v4.14.0...v4.14.1) (2025-11-06)

**Note:** Version bump only for package @sanity/migrate

## [4.14.0](https://github.com/sanity-io/sanity/compare/v4.13.0...v4.14.0) (2025-11-06)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.12.1 ([#11029](https://github.com/sanity-io/sanity/issues/11029)) ([df2aa67](https://github.com/sanity-io/sanity/commit/df2aa672f39c9a847e4102f1f0e18d240e1aa808)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.13.0](https://github.com/sanity-io/sanity/compare/v4.12.0...v4.13.0) (2025-11-03)

### Bug Fixes

* **deps:** catalog vitest, jsdom add overrides ([a54467e](https://github.com/sanity-io/sanity/commit/a54467e2e5a2b6cd0fceb46b37f3143577cb45bc)) by Bjørge Næss (bjoerge@gmail.com)

## [4.12.0](https://github.com/sanity-io/sanity/compare/v4.11.0...v4.12.0) (2025-10-28)

**Note:** Version bump only for package @sanity/migrate

## [4.11.0](https://github.com/sanity-io/sanity/compare/v4.10.3...v4.11.0) (2025-10-21)

### Bug Fixes

* **deps:** update dependency @sanity/mutate to ^0.14.0 ([#10837](https://github.com/sanity-io/sanity/issues/10837)) ([0d5e3cb](https://github.com/sanity-io/sanity/commit/0d5e3cb544e84f22430f6e5f8730d561f98d43ad)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* **deps:** update dependency groq-js to ^1.20.0 ([#10852](https://github.com/sanity-io/sanity/issues/10852)) ([ae0f0c7](https://github.com/sanity-io/sanity/commit/ae0f0c78f89281b48f0dec0340ae55acf51c768b)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [4.10.3](https://github.com/sanity-io/sanity/compare/v4.10.2...v4.10.3) (2025-10-14)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.12.0 ([#10802](https://github.com/sanity-io/sanity/issues/10802)) ([391127a](https://github.com/sanity-io/sanity/commit/391127adf802b946deba689f64099cb4ee306e61))

## [4.10.2](https://github.com/sanity-io/sanity/compare/v4.10.1...v4.10.2) (2025-09-30)

**Note:** Version bump only for package @sanity/migrate

## [4.10.1](https://github.com/sanity-io/sanity/compare/v4.10.0...v4.10.1) (2025-09-25)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.19.0 ([#10751](https://github.com/sanity-io/sanity/issues/10751)) ([0e61cf3](https://github.com/sanity-io/sanity/commit/0e61cf345b61c49a2408c40210e60aa165ea8a97))

## [4.10.0](https://github.com/sanity-io/sanity/compare/v4.9.0...v4.10.0) (2025-09-23)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.11.2 ([#10667](https://github.com/sanity-io/sanity/issues/10667)) ([3d3ea0d](https://github.com/sanity-io/sanity/commit/3d3ea0df4bad43af82ae6b10f0c2ca6c7270bfeb))

## [4.9.0](https://github.com/sanity-io/sanity/compare/v4.8.1...v4.9.0) (2025-09-16)

**Note:** Version bump only for package @sanity/migrate

## [4.8.1](https://github.com/sanity-io/sanity/compare/v4.8.0...v4.8.1) (2025-09-10)

**Note:** Version bump only for package @sanity/migrate

## [4.8.0](https://github.com/sanity-io/sanity/compare/v4.7.0...v4.8.0) (2025-09-10)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.11.1 ([#10593](https://github.com/sanity-io/sanity/issues/10593)) ([96d3546](https://github.com/sanity-io/sanity/commit/96d35461db9de547e7ddd3d8987501ae41f9423d))

## [4.7.0](https://github.com/sanity-io/sanity/compare/v4.6.1...v4.7.0) (2025-09-09)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.11.0 ([#10518](https://github.com/sanity-io/sanity/issues/10518)) ([5cfeba6](https://github.com/sanity-io/sanity/commit/5cfeba6b5d7f03c566740298ca4661c1066cc6aa))
* **deps:** update dependency @sanity/mutate to ^0.13.0 ([#10468](https://github.com/sanity-io/sanity/issues/10468)) ([0efa5b4](https://github.com/sanity-io/sanity/commit/0efa5b4a41fbbe56a4fac5b5596d80debfb4e0be))
* **deps:** update dependency groq-js to ^1.18.0 ([#10576](https://github.com/sanity-io/sanity/issues/10576)) ([176527f](https://github.com/sanity-io/sanity/commit/176527ff1aa281cb7a890e9abe00185a60263f2a))

## [4.6.1](https://github.com/sanity-io/sanity/compare/v4.6.0...v4.6.1) (2025-09-02)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.10.0 ([#10465](https://github.com/sanity-io/sanity/issues/10465)) ([62103ca](https://github.com/sanity-io/sanity/commit/62103ca0e384f49317a8c25cdb578ca5895fbb1a))
* **deps:** update dependency @sanity/mutate to ^0.12.5 ([#10433](https://github.com/sanity-io/sanity/issues/10433)) ([d916a84](https://github.com/sanity-io/sanity/commit/d916a843c9e75fe5819f77a87a8c936dbc531223))
* revert "fix(deps): update dependency @sanity/mutate to ^0.12.5" ([#10467](https://github.com/sanity-io/sanity/issues/10467)) ([3f67302](https://github.com/sanity-io/sanity/commit/3f67302dfe3a807c3b907722cf94cc8861d8d74c))

## [4.6.0](https://github.com/sanity-io/sanity/compare/v4.5.0...v4.6.0) (2025-08-26)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.9.0 ([#10412](https://github.com/sanity-io/sanity/issues/10412)) ([392f5dc](https://github.com/sanity-io/sanity/commit/392f5dc710fd1184709b268a4cc40b6af2e37162))

## [4.5.0](https://github.com/sanity-io/sanity/compare/v4.4.1...v4.5.0) (2025-08-19)

**Note:** Version bump only for package @sanity/migrate

## [4.4.1](https://github.com/sanity-io/sanity/compare/v4.4.0...v4.4.1) (2025-08-14)

### Bug Fixes

* allow v20 in node engines ([#10290](https://github.com/sanity-io/sanity/issues/10290)) ([73150e9](https://github.com/sanity-io/sanity/commit/73150e9befde5cb531279c9b206a08682df3ff38))

## [4.4.0](https://github.com/sanity-io/sanity/compare/v4.3.0...v4.4.0) (2025-08-13)

### Bug Fixes

* update engines to require node >=22.12.0 ([#10227](https://github.com/sanity-io/sanity/issues/10227)) ([c1b9fe2](https://github.com/sanity-io/sanity/commit/c1b9fe2b70ccbb9ff4bce0845dfaad25cafcd35a))

## [4.3.0](https://github.com/sanity-io/sanity/compare/v4.2.0...v4.3.0) (2025-08-05)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.8.2 ([#10181](https://github.com/sanity-io/sanity/issues/10181)) ([f63be89](https://github.com/sanity-io/sanity/commit/f63be89404282e45a64b18acc2dee7585bd3dcf1))

## [4.2.0](https://github.com/sanity-io/sanity/compare/v4.1.1...v4.2.0) (2025-07-29)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.8.1 ([#10066](https://github.com/sanity-io/sanity/issues/10066)) ([4e0d1c5](https://github.com/sanity-io/sanity/commit/4e0d1c53856b2e6bf6c61b3609fa8ba6fcd011dc))
* **deps:** update dependency groq-js to ^1.17.3 ([#10069](https://github.com/sanity-io/sanity/issues/10069)) ([d74c4fb](https://github.com/sanity-io/sanity/commit/d74c4fb87eeae2bd18cd99a5df725c8469b8f8e7))

## [4.1.1](https://github.com/sanity-io/sanity/compare/v4.1.0...v4.1.1) (2025-07-22)

**Note:** Version bump only for package @sanity/migrate

## [4.1.0](https://github.com/sanity-io/sanity/compare/v4.0.1...v4.1.0) (2025-07-21)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.8.0 ([#9974](https://github.com/sanity-io/sanity/issues/9974)) ([abca37f](https://github.com/sanity-io/sanity/commit/abca37f07db11a1b97c53e6718f293542237a1ca))
* **deps:** update dependency groq-js to ^1.17.2 ([#10020](https://github.com/sanity-io/sanity/issues/10020)) ([1c2dcb0](https://github.com/sanity-io/sanity/commit/1c2dcb096a8874e72bbc35e4a9fb7e1de7526eb0))

## [4.0.1](https://github.com/sanity-io/sanity/compare/v4.0.0...v4.0.1) (2025-07-16)

**Note:** Version bump only for package @sanity/migrate

## [4.0.0](https://github.com/sanity-io/sanity/compare/v3.99.0...v4.0.0) (2025-07-14)

### ⚠ BREAKING CHANGES

* remove node 18, make base 20 (#9804)

### Bug Fixes

* remove node 18, make base 20 ([#9804](https://github.com/sanity-io/sanity/issues/9804)) ([8fa2157](https://github.com/sanity-io/sanity/commit/8fa2157bf7d5f1390f0e1663cb32bb1ffd361188))

## [3.99.0](https://github.com/sanity-io/sanity/compare/v3.98.1...v3.99.0) (2025-07-11)

**Note:** Version bump only for package @sanity/migrate

## <small>3.98.1 (2025-07-09)</small>

**Note:** Version bump only for package @sanity/migrate

## [3.98.0](https://github.com/sanity-io/sanity/compare/v3.97.1...v3.98.0) (2025-07-07)

**Note:** Version bump only for package @sanity/migrate

## [3.97.1](https://github.com/sanity-io/sanity/compare/v3.97.0...v3.97.1) (2025-07-04)

**Note:** Version bump only for package @sanity/migrate

## [3.97.0](https://github.com/sanity-io/sanity/compare/v3.96.0...v3.97.0) (2025-07-04)

**Note:** Version bump only for package @sanity/migrate

## [3.96.0](https://github.com/sanity-io/sanity/compare/v3.95.0...v3.96.0) (2025-07-02)

**Note:** Version bump only for package @sanity/migrate

## [3.95.0](https://github.com/sanity-io/sanity/compare/v3.94.2...v3.95.0) (2025-06-25)

**Note:** Version bump only for package @sanity/migrate

## [3.94.2](https://github.com/sanity-io/sanity/compare/v3.94.1...v3.94.2) (2025-06-24)

**Note:** Version bump only for package @sanity/migrate

## [3.94.1](https://github.com/sanity-io/sanity/compare/v3.94.0...v3.94.1) (2025-06-24)

**Note:** Version bump only for package @sanity/migrate

## [3.94.0](https://github.com/sanity-io/sanity/compare/v3.93.0...v3.94.0) (2025-06-24)

### Bug Fixes

* **deps:** update dependency groq-js to ^1.17.1 ([#9766](https://github.com/sanity-io/sanity/issues/9766)) ([f915231](https://github.com/sanity-io/sanity/commit/f915231339443a233f4ff981dc7632dc8a0106aa)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* stop publishing src folders to npm ([#9744](https://github.com/sanity-io/sanity/issues/9744)) ([e9296c1](https://github.com/sanity-io/sanity/commit/e9296c12d1c68ea912a309a6bfe6cb752172ba07)) by Cody Olsen (81981+stipsan@users.noreply.github.com)

## [3.93.0](https://github.com/sanity-io/sanity/compare/v3.92.0...v3.93.0) (2025-06-17)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.6.0 ([#9649](https://github.com/sanity-io/sanity/issues/9649)) ([e41e814](https://github.com/sanity-io/sanity/commit/e41e8140d2de74151228f535181d368407aa9111)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [3.92.0](https://github.com/sanity-io/sanity/compare/v3.91.0...v3.92.0) (2025-06-10)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.4.1 ([#9563](https://github.com/sanity-io/sanity/issues/9563)) ([28995c1](https://github.com/sanity-io/sanity/commit/28995c11d7e920467e50116a5be97f215ab85fd2)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* **deps:** update dependency @sanity/client to ^7.5.0 ([#9591](https://github.com/sanity-io/sanity/issues/9591)) ([f33154b](https://github.com/sanity-io/sanity/commit/f33154ba7336299ee0969a0a8db5bf106c3a7825)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

## [3.91.0](https://github.com/sanity-io/sanity/compare/v3.90.0...v3.91.0) (2025-06-03)

### Bug Fixes

* **deps:** update dependency @sanity/client to ^7.4.0 ([#9527](https://github.com/sanity-io/sanity/issues/9527)) ([1184899](https://github.com/sanity-io/sanity/commit/1184899e50bf559e0f47db0e94df942a7fa7be3a)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)
* **deps:** update dependency groq-js to ^1.17.0 ([#9507](https://github.com/sanity-io/sanity/issues/9507)) ([ceb86ec](https://github.com/sanity-io/sanity/commit/ceb86ecd0d98f5028f81d2909a92c94ad15e89c5)) by renovate[bot] (29139614+renovate[bot]@users.noreply.github.com)

### Reverts

* publish v3.91.0 ([#9546](https://github.com/sanity-io/sanity/issues/9546)) ([#9550](https://github.com/sanity-io/sanity/issues/9550)) ([d191e4c](https://github.com/sanity-io/sanity/commit/d191e4cdbccc68cda01f864c0290528df91d9571)) by Bjørge Næss (bjoerge@gmail.com)

# Changelog

## [3.86.1](https://github.com/sanity-io/sanity/compare/v3.86.0...v3.86.1) (2025-04-23)

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @sanity/types bumped to 3.86.1
    * @sanity/util bumped to 3.86.1

## [3.86.0](https://github.com/sanity-io/sanity/compare/migrate-v3.85.1...migrate-v3.86.0) (2025-04-22)

### Miscellaneous Chores

* **migrate:** Synchronize studio versions

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @sanity/types bumped to 3.86.0
    * @sanity/util bumped to 3.86.0
