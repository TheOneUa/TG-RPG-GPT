/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Classic Launcher
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    const ClassicLauncher = {

        initialized: false,

        /**
         * Запуск Classic Engine
         */
        async start() {

            if (this.initialized)
                return;

            this.initialized = true;

            const manifest = TGRPG.Boot.Manifest.classic;

            this.printInfo(manifest);

            await TGRPG.Boot.Loader.load(manifest);

            this.onStarted();

        },

        /**
         * Информация о движке
         */
        printInfo(manifest) {

            console.group("Classic Launcher");

            console.log("Engine :", "Classic");

            console.log("Version:", manifest.version);

            console.log("Scripts:", manifest.scripts.length);

            console.groupEnd();

        },

        /**
         * После запуска
         */
        onStarted() {

            console.log("Classic Engine loaded.");

        },

        /**
         * Проверка
         */
        isStarted() {

            return this.initialized;

        }

    };

    TGRPG.Boot.ClassicLauncher = ClassicLauncher;

})(window.TGRPG);