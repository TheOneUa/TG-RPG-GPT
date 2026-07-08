/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * NextGen Launcher
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    const NextGenLauncher = {

        initialized: false,

        /**
         * Запуск NextGen
         */
        async start() {

            if (this.initialized)
                return;

            this.initialized = true;

            const manifest = TGRPG.Boot.Manifest.nextgen;

            this.printInfo(manifest);

            await TGRPG.Boot.Loader.load(manifest);

            this.onStarted();

        },

        /**
         * Информация
         */
        printInfo(manifest) {

            console.group("NextGen Launcher");

            console.log("Engine :", "NextGen");

            console.log("Version:", manifest.version);

            console.log("Scripts:", manifest.scripts.length);

            console.groupEnd();

        },

        /**
         * После запуска
         */
        onStarted() {

            console.log("NextGen Engine loaded.");

        },

        /**
         * Проверка
         */
        isStarted() {

            return this.initialized;

        }

    };

    TGRPG.Boot.NextGenLauncher = NextGenLauncher;

})(window.TGRPG);